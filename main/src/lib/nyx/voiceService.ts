// ============================================================
// VOICE SERVICE - Web Speech API (Offline capable, free)
// ============================================================

// Type declarations for Web Speech API
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => ISpeechRecognition;
    webkitSpeechRecognition: new () => ISpeechRecognition;
  }
}

export interface VoiceServiceConfig {
  onResult?: (transcript: string, isFinal: boolean) => void;
  onError?: (error: string) => void;
  onStart?: () => void;
  onEnd?: () => void;
  language?: string;
}

export interface SpeechConfig {
  voice?: SpeechSynthesisVoice;
  pitch?: number;
  rate?: number;
  volume?: number;
}

class VoiceService {
  private recognition: ISpeechRecognition | null = null;
  private synthesis: SpeechSynthesis;
  private isListening = false;
  private config: VoiceServiceConfig = {};
  private preferredVoice: SpeechSynthesisVoice | null = null;
  
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.initVoice();
  }
  
  // Check if speech recognition is supported
  isRecognitionSupported(): boolean {
    return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  }
  
  // Check if speech synthesis is supported
  isSynthesisSupported(): boolean {
    return 'speechSynthesis' in window;
  }
  
  // Initialize preferred voice for Nyx (female, slightly lower pitch)
  private initVoice(): void {
    const loadVoices = () => {
      const voices = this.synthesis.getVoices();
      // Prefer female English voices
      this.preferredVoice = voices.find(v => 
        v.lang.startsWith('en') && v.name.toLowerCase().includes('female')
      ) || voices.find(v => 
        v.lang.startsWith('en') && (
          v.name.toLowerCase().includes('samantha') ||
          v.name.toLowerCase().includes('victoria') ||
          v.name.toLowerCase().includes('karen') ||
          v.name.toLowerCase().includes('moira')
        )
      ) || voices.find(v => v.lang.startsWith('en'));
    };
    
    if (this.synthesis.getVoices().length > 0) {
      loadVoices();
    } else {
      this.synthesis.addEventListener('voiceschanged', loadVoices);
    }
  }
  
  // Get available voices
  getVoices(): SpeechSynthesisVoice[] {
    return this.synthesis.getVoices();
  }
  
  // Set preferred voice
  setVoice(voice: SpeechSynthesisVoice): void {
    this.preferredVoice = voice;
  }
  
  // Start listening
  startListening(config: VoiceServiceConfig = {}): boolean {
    if (!this.isRecognitionSupported()) {
      config.onError?.('Speech recognition not supported in this browser');
      return false;
    }
    
    this.config = config;
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = config.language || 'en-US';
    
    this.recognition.onstart = () => {
      this.isListening = true;
      config.onStart?.();
    };
    
    this.recognition.onend = () => {
      this.isListening = false;
      config.onEnd?.();
    };
    
    this.recognition.onresult = (event) => {
      const results = event.results;
      const lastResult = results[results.length - 1];
      const transcript = lastResult[0].transcript;
      const isFinal = lastResult.isFinal;
      
      config.onResult?.(transcript, isFinal);
    };
    
    this.recognition.onerror = (event) => {
      config.onError?.(event.error);
    };
    
    try {
      this.recognition.start();
      return true;
    } catch (error) {
      config.onError?.('Failed to start speech recognition');
      return false;
    }
  }
  
  // Stop listening
  stopListening(): void {
    if (this.recognition) {
      this.recognition.stop();
      this.recognition = null;
    }
    this.isListening = false;
  }
  
  // Check if currently listening
  getIsListening(): boolean {
    return this.isListening;
  }
  
  // Speak text
  speak(text: string, config: SpeechConfig = {}): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.isSynthesisSupported()) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }
      
      // Cancel any ongoing speech
      this.synthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = config.voice || this.preferredVoice;
      utterance.pitch = config.pitch ?? 0.9; // Slightly lower for Nyx
      utterance.rate = config.rate ?? 0.95; // Slightly slower for clarity
      utterance.volume = config.volume ?? 1;
      
      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(new Error(event.error));
      
      this.synthesis.speak(utterance);
    });
  }
  
  // Stop speaking
  stopSpeaking(): void {
    this.synthesis.cancel();
  }
  
  // Check if currently speaking
  getIsSpeaking(): boolean {
    return this.synthesis.speaking;
  }
}

// Singleton instance
export const voiceService = new VoiceService();
