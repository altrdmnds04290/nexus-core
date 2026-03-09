import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles, Send, Music, Video, Mic,
  Wand2, Zap, Brain, MessageSquare, Image,
  Settings as SettingsIcon, RefreshCw
} from 'lucide-react';
import { useAvatar } from '../avatar/AvatarProvider';
import { aiService, isOllamaRunning, isPuterAvailable, getOllamaModels, AIMessage, AIProvider } from '@/lib/ai/aiService';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'image' | 'music' | 'video';
  provider?: AIProvider;
  model?: string;
}

export const AIDrawer = () => {
  const { setIsTyping, avatarMessages } = useAvatar();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1', role: 'assistant',
      content: 'Hey~ I\'m connected to your AI backend. Ask me anything, or switch between Puter.js (free cloud AI) and Ollama (local AI on localhost:11434).',
      type: 'text'
    }
  ]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'chat' | 'image' | 'music' | 'video'>('chat');
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [ollamaStatus, setOllamaStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [puterStatus, setPuterStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [ollamaModels, setOllamaModels] = useState<string[]>([]);
  const [aiConfig, setAiConfig] = useState(aiService.getConfig());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check AI provider status
  useEffect(() => {
    const checkStatus = async () => {
      const ollama = await isOllamaRunning();
      setOllamaStatus(ollama ? 'online' : 'offline');
      if (ollama) {
        const models = await getOllamaModels();
        setOllamaModels(models);
      }

      const puter = await isPuterAvailable();
      setPuterStatus(puter ? 'online' : 'offline');
    };
    checkStatus();
  }, []);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Listen for avatar messages
  useEffect(() => {
    if (avatarMessages.length > 0) {
      const lastMessage = avatarMessages[avatarMessages.length - 1];
      const aiMsg: Message = {
        id: Date.now().toString(), role: 'assistant',
        content: `🖤 Nyx says: "${lastMessage}"`, type: 'text'
      };
      setMessages(prev => [...prev, aiMsg]);
    }
  }, [avatarMessages]);

  const sendMessage = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, type: 'text' };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      // Build conversation history
      const history: AIMessage[] = messages
        .filter(m => m.type === 'text')
        .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }));

      const response = await aiService.chat(currentInput, history);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(), role: 'assistant',
        content: response.content, type: 'text',
        provider: response.provider, model: response.model,
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(), role: 'assistant',
        content: `⚠️ AI Error: ${err instanceof Error ? err.message : 'Failed to connect'}. Check Ollama (localhost:11434) or Puter.js connection.`,
        type: 'text',
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages]);

  const updateProvider = (provider: AIProvider) => {
    aiService.updateConfig({ preferredProvider: provider });
    setAiConfig(aiService.getConfig());
  };

  const updateOllamaModel = (model: string) => {
    aiService.updateConfig({ ollamaModel: model });
    setAiConfig(aiService.getConfig());
  };

  const modes = [
    { id: 'chat', icon: MessageSquare, label: 'Chat' },
    { id: 'image', icon: Image, label: 'Image' },
    { id: 'music', icon: Music, label: 'Music' },
    { id: 'video', icon: Video, label: 'Video' },
  ] as const;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-primary/20">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-lg bg-primary/20 box-glow">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-lg text-glow">NEXUS AI</h2>
            <p className="text-xs text-muted-foreground">
              {aiConfig.preferredProvider === 'puter' ? 'Puter.js (Free Cloud)' : `Ollama (${aiConfig.ollamaModel})`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Provider status */}
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${puterStatus === 'online' ? 'bg-primary' : puterStatus === 'offline' ? 'bg-destructive' : 'bg-terminal-amber animate-pulse'}`} />
              <span className="text-[10px] text-muted-foreground">P</span>
            </div>
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${ollamaStatus === 'online' ? 'bg-primary' : ollamaStatus === 'offline' ? 'bg-destructive' : 'bg-terminal-amber animate-pulse'}`} />
              <span className="text-[10px] text-muted-foreground">O</span>
            </div>
            <button onClick={() => setShowSettings(!showSettings)} className="p-1.5 rounded-lg hover:bg-primary/10">
              <SettingsIcon className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Settings panel */}
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="mb-3 p-3 rounded-lg bg-card/50 border border-primary/20 space-y-2 overflow-hidden"
          >
            <p className="text-xs text-muted-foreground font-display">AI PROVIDER</p>
            <div className="flex gap-2">
              <button
                onClick={() => updateProvider('puter')}
                className={`flex-1 py-2 rounded-lg border text-xs transition-colors ${
                  aiConfig.preferredProvider === 'puter'
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'border-primary/20 text-muted-foreground hover:border-primary/40'
                }`}
              >
                Puter.js (Free)
                <span className={`block text-[10px] mt-0.5 ${puterStatus === 'online' ? 'text-primary' : 'text-destructive'}`}>
                  {puterStatus}
                </span>
              </button>
              <button
                onClick={() => updateProvider('ollama')}
                className={`flex-1 py-2 rounded-lg border text-xs transition-colors ${
                  aiConfig.preferredProvider === 'ollama'
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'border-primary/20 text-muted-foreground hover:border-primary/40'
                }`}
              >
                Ollama (Local)
                <span className={`block text-[10px] mt-0.5 ${ollamaStatus === 'online' ? 'text-primary' : 'text-destructive'}`}>
                  {ollamaStatus}
                </span>
              </button>
            </div>
            {aiConfig.preferredProvider === 'ollama' && ollamaModels.length > 0 && (
              <div>
                <p className="text-[10px] text-muted-foreground mb-1">Model:</p>
                <div className="flex flex-wrap gap-1">
                  {ollamaModels.map(model => (
                    <button
                      key={model}
                      onClick={() => updateOllamaModel(model)}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        aiConfig.ollamaModel === model
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {model}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Mode selector */}
        <div className="flex gap-2">
          {modes.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border transition-all ${
                mode === id
                  ? 'bg-primary/20 border-primary box-glow text-primary'
                  : 'border-primary/20 hover:border-primary/40 text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-3 rounded-lg ${
              msg.role === 'user'
                ? 'bg-primary/20 border border-primary/30'
                : 'bg-card border border-primary/10'
            }`}>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3 h-3 text-primary" />
                  <span className="text-xs text-primary font-display">NEXUS AI</span>
                  {msg.provider && (
                    <span className="text-[9px] text-muted-foreground ml-auto">
                      {msg.provider === 'puter' ? 'puter' : msg.model}
                    </span>
                  )}
                </div>
              )}
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="p-3 rounded-lg bg-card border border-primary/10">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-3 h-3 text-primary animate-spin" />
                <span className="text-xs text-muted-foreground">Thinking...</span>
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-primary/20">
        <div className="flex gap-2">
          <button className="p-2 rounded-lg border border-primary/20 hover:border-primary/50 hover:bg-primary/10 transition-all">
            <Mic className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-input border border-primary/20 focus-within:border-primary/50 focus-within:box-glow transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setIsTyping(e.target.value.length > 0);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  sendMessage();
                  setIsTyping(false);
                }
              }}
              onBlur={() => setIsTyping(false)}
              placeholder={`${mode === 'chat' ? 'Ask anything...' : `Describe your ${mode}...`}`}
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <Wand2 className="w-4 h-4 text-muted-foreground" />
          </div>
          <button
            onClick={sendMessage}
            disabled={isLoading}
            className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 box-glow transition-all disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
