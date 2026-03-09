import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { NyxAppearance, DEFAULT_APPEARANCE, PRESETS } from '@/lib/nyx/customization';
import { parseVoiceCommand, applyCommand, generateResponse } from '@/lib/nyx/voiceParser';
import { voiceService } from '@/lib/nyx/voiceService';

interface NyxContextType {
  // Appearance
  appearance: NyxAppearance;
  setAppearance: (appearance: NyxAppearance) => void;
  applyPreset: (presetName: string) => void;
  updateAppearance: (category: keyof NyxAppearance, value: Partial<NyxAppearance[keyof NyxAppearance]> | string) => void;
  
  // Voice
  isListening: boolean;
  isSpeaking: boolean;
  startListening: () => void;
  stopListening: () => void;
  speak: (text: string) => Promise<void>;
  lastTranscript: string;
  
  // State
  currentExpression: string;
  speechBubble: string | null;
  isVoiceSupported: boolean;
  
  // Settings
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
}

const NyxContext = createContext<NyxContextType | null>(null);

export const useNyx = () => {
  const context = useContext(NyxContext);
  if (!context) {
    throw new Error('useNyx must be used within NyxProvider');
  }
  return context;
};

export const NyxProvider = ({ children }: { children: ReactNode }) => {
  // Appearance state
  const [appearance, setAppearance] = useState<NyxAppearance>(() => {
    const saved = localStorage.getItem('nyx-appearance');
    return saved ? JSON.parse(saved) : DEFAULT_APPEARANCE;
  });
  
  // Voice state
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  
  // UI state
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentExpression, setCurrentExpression] = useState(appearance.expression);
  
  // Check voice support
  const isVoiceSupported = voiceService.isRecognitionSupported() && voiceService.isSynthesisSupported();
  
  // Save appearance to localStorage
  useEffect(() => {
    localStorage.setItem('nyx-appearance', JSON.stringify(appearance));
  }, [appearance]);
  
  // Apply preset
  const applyPreset = useCallback((presetName: string) => {
    const preset = PRESETS[presetName];
    if (preset) {
      setAppearance(prev => ({
        ...prev,
        ...preset,
        hair: { ...prev.hair, ...preset.hair },
        eyes: { ...prev.eyes, ...preset.eyes },
        lips: { ...prev.lips, ...preset.lips },
        skin: { ...prev.skin, ...preset.skin },
        clothing: { ...prev.clothing, ...preset.clothing },
      }));
    }
  }, []);
  
  // Update specific appearance category
  const updateAppearance = useCallback((
    category: keyof NyxAppearance, 
    value: Partial<NyxAppearance[keyof NyxAppearance]> | string
  ) => {
    setAppearance(prev => {
      if (typeof value === 'string') {
        return { ...prev, [category]: value };
      }
      const currentValue = prev[category];
      if (typeof currentValue === 'object') {
        return {
          ...prev,
          [category]: { ...currentValue, ...value },
        };
      }
      return prev;
    });
  }, []);
  
  // Speak with expression animation
  const speak = useCallback(async (text: string) => {
    setSpeechBubble(text);
    setIsSpeaking(true);
    
    // Show expression while speaking
    setCurrentExpression('speaking');
    
    try {
      await voiceService.speak(text);
    } catch (error) {
      console.error('Speech error:', error);
    } finally {
      setIsSpeaking(false);
      setSpeechBubble(null);
      setCurrentExpression(appearance.expression);
    }
  }, [appearance.expression]);
  
  // Handle voice command
  const handleVoiceCommand = useCallback((transcript: string, isFinal: boolean) => {
    setLastTranscript(transcript);
    
    if (isFinal && transcript.toLowerCase().includes('nyx')) {
      // Remove "nyx" from command
      const command = transcript.toLowerCase().replace(/hey\s*nyx|nyx/g, '').trim();
      
      if (command) {
        const parsed = parseVoiceCommand(command);
        const response = generateResponse(parsed);
        
        // Apply the command
        if (parsed.type !== 'unknown') {
          const newAppearance = applyCommand(parsed, appearance);
          setAppearance(newAppearance);
          
          // React with expression
          setCurrentExpression('happy');
          setTimeout(() => setCurrentExpression(newAppearance.expression), 2000);
        }
        
        // Speak response
        speak(response);
      }
    }
  }, [appearance, speak]);
  
  // Start listening
  const startListening = useCallback(() => {
    if (!isVoiceSupported) return;
    
    voiceService.startListening({
      onResult: handleVoiceCommand,
      onStart: () => setIsListening(true),
      onEnd: () => setIsListening(false),
      onError: (error) => {
        console.error('Voice error:', error);
        setIsListening(false);
      },
    });
  }, [isVoiceSupported, handleVoiceCommand]);
  
  // Stop listening
  const stopListening = useCallback(() => {
    voiceService.stopListening();
    setIsListening(false);
  }, []);
  
  return (
    <NyxContext.Provider value={{
      appearance,
      setAppearance,
      applyPreset,
      updateAppearance,
      isListening,
      isSpeaking,
      startListening,
      stopListening,
      speak,
      lastTranscript,
      currentExpression,
      speechBubble,
      isVoiceSupported,
      isSettingsOpen,
      setIsSettingsOpen,
    }}>
      {children}
    </NyxContext.Provider>
  );
};
