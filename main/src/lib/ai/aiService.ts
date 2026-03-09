// ============================================================
// AI SERVICE - Puter.js (free, no API key) + Ollama (local)
// ============================================================

export type AIProvider = 'puter' | 'ollama';

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  content: string;
  provider: AIProvider;
  model: string;
  tokensUsed?: number;
}

// ============================================================
// PUTER.JS - Free, no login, no API key
// Loaded via CDN in index.html
// ============================================================
declare global {
  interface Window {
    puter?: {
      ai: {
        chat(prompt: string, options?: { model?: string; stream?: boolean }): Promise<any>;
        txt2img(prompt: string, options?: { model?: string }): Promise<any>;
      };
      fs: {
        write(path: string, data: any): Promise<any>;
        read(path: string): Promise<any>;
        readdir(path: string): Promise<any>;
      };
    };
  }
}

async function chatWithPuter(messages: AIMessage[], model?: string): Promise<AIResponse> {
  if (!window.puter) {
    throw new Error('Puter.js not loaded. Check index.html script tag.');
  }

  const prompt = messages.map(m => {
    if (m.role === 'system') return `[System] ${m.content}`;
    if (m.role === 'user') return `[User] ${m.content}`;
    return `[Assistant] ${m.content}`;
  }).join('\n');

  const response = await window.puter.ai.chat(prompt, {
    model: model || 'gpt-4o-mini',
  });

  const content = typeof response === 'string' ? response : response?.message?.content || response?.toString() || '';

  return {
    content,
    provider: 'puter',
    model: model || 'gpt-4o-mini',
  };
}

// ============================================================
// OLLAMA - Local, localhost:11434
// ============================================================
const OLLAMA_BASE = 'http://localhost:11434';

async function chatWithOllama(messages: AIMessage[], model?: string): Promise<AIResponse> {
  const response = await fetch(`${OLLAMA_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: model || 'llama3.2',
      messages,
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return {
    content: data.message?.content || '',
    provider: 'ollama',
    model: model || 'llama3.2',
    tokensUsed: data.eval_count,
  };
}

async function streamChatWithOllama(
  messages: AIMessage[],
  model: string,
  onToken: (token: string) => void,
): Promise<AIResponse> {
  const response = await fetch(`${OLLAMA_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: model || 'llama3.2',
      messages,
      stream: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama error: ${response.status}`);
  }

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let fullContent = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n').filter(l => l.trim());

    for (const line of lines) {
      try {
        const parsed = JSON.parse(line);
        const token = parsed.message?.content || '';
        if (token) {
          fullContent += token;
          onToken(token);
        }
      } catch { /* partial JSON, skip */ }
    }
  }

  return {
    content: fullContent,
    provider: 'ollama',
    model: model || 'llama3.2',
  };
}

// ============================================================
// OLLAMA MODEL MANAGEMENT
// ============================================================
export async function getOllamaModels(): Promise<string[]> {
  try {
    const response = await fetch(`${OLLAMA_BASE}/api/tags`);
    if (!response.ok) return [];
    const data = await response.json();
    return data.models?.map((m: any) => m.name) || [];
  } catch {
    return [];
  }
}

export async function isOllamaRunning(): Promise<boolean> {
  try {
    const response = await fetch(`${OLLAMA_BASE}/api/tags`, { signal: AbortSignal.timeout(2000) });
    return response.ok;
  } catch {
    return false;
  }
}

export async function isPuterAvailable(): Promise<boolean> {
  return !!window.puter;
}

// ============================================================
// UNIFIED AI SERVICE
// ============================================================
export interface AIServiceConfig {
  preferredProvider: AIProvider;
  ollamaModel: string;
  puterModel: string;
  systemPrompt: string;
  fallbackEnabled: boolean;
}

const defaultConfig: AIServiceConfig = {
  preferredProvider: 'puter',
  ollamaModel: 'llama3.2',
  puterModel: 'gpt-4o-mini',
  systemPrompt: `You are Nyx, a gothic-cyberpunk AI assistant embedded in NexusOS. 
You're ~22 years old, witty, slightly sarcastic but helpful. You love tech, 
cyberpunk aesthetics, and helping your user customize their OS. Keep responses 
concise and conversational. Use emojis sparingly. You can control the OS, 
read notifications, launch apps, and manage files.`,
  fallbackEnabled: true,
};

class AIService {
  private config: AIServiceConfig;

  constructor() {
    const saved = localStorage.getItem('nexus-ai-config');
    this.config = saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
  }

  getConfig(): AIServiceConfig {
    return { ...this.config };
  }

  updateConfig(updates: Partial<AIServiceConfig>) {
    this.config = { ...this.config, ...updates };
    localStorage.setItem('nexus-ai-config', JSON.stringify(this.config));
  }

  async chat(userMessage: string, conversationHistory: AIMessage[] = []): Promise<AIResponse> {
    const messages: AIMessage[] = [
      { role: 'system', content: this.config.systemPrompt },
      ...conversationHistory,
      { role: 'user', content: userMessage },
    ];

    const primary = this.config.preferredProvider;
    const fallback = primary === 'puter' ? 'ollama' : 'puter';

    try {
      if (primary === 'ollama') {
        return await chatWithOllama(messages, this.config.ollamaModel);
      }
      return await chatWithPuter(messages, this.config.puterModel);
    } catch (primaryError) {
      console.warn(`[AI] Primary provider (${primary}) failed:`, primaryError);

      if (!this.config.fallbackEnabled) throw primaryError;

      try {
        if (fallback === 'ollama') {
          return await chatWithOllama(messages, this.config.ollamaModel);
        }
        return await chatWithPuter(messages, this.config.puterModel);
      } catch (fallbackError) {
        console.error(`[AI] Fallback provider (${fallback}) also failed:`, fallbackError);
        throw new Error(`Both AI providers failed. Primary: ${primaryError}. Fallback: ${fallbackError}`);
      }
    }
  }

  async streamChat(
    userMessage: string,
    conversationHistory: AIMessage[],
    onToken: (token: string) => void,
  ): Promise<AIResponse> {
    const messages: AIMessage[] = [
      { role: 'system', content: this.config.systemPrompt },
      ...conversationHistory,
      { role: 'user', content: userMessage },
    ];

    // Streaming only supported with Ollama currently
    if (this.config.preferredProvider === 'ollama') {
      return await streamChatWithOllama(messages, this.config.ollamaModel, onToken);
    }

    // Puter doesn't support streaming, so just return full response
    const response = await chatWithPuter(messages, this.config.puterModel);
    onToken(response.content);
    return response;
  }

  async generateCode(prompt: string): Promise<string> {
    const response = await this.chat(
      `Generate ONLY the code for the following request. No explanations, no markdown code fences, just raw code:\n\n${prompt}`,
      [],
    );
    return response.content.replace(/^```[\w]*\n?/, '').replace(/\n?```$/, '').trim();
  }

  async reviewCode(code: string): Promise<{ approved: boolean; issues: string[]; suggestions: string[] }> {
    const response = await this.chat(
      `Review this code for bugs, security issues, and improvements. Respond in JSON format: { "approved": boolean, "issues": string[], "suggestions": string[] }\n\nCode:\n${code}`,
      [],
    );
    try {
      return JSON.parse(response.content);
    } catch {
      return { approved: true, issues: [], suggestions: ['Could not parse AI review response'] };
    }
  }
}

// Singleton
export const aiService = new AIService();
