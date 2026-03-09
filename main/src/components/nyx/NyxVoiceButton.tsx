import { useNyx } from '../nyx/NyxProvider';
import { Mic, MicOff, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export const NyxVoiceButton = () => {
  const { 
    isListening, 
    startListening, 
    stopListening, 
    isVoiceSupported,
    setIsSettingsOpen,
    lastTranscript,
  } = useNyx();
  
  if (!isVoiceSupported) return null;
  
  return (
    <div className="fixed bottom-20 right-4 z-[90] flex flex-col gap-2">
      {/* Transcript display */}
      {isListening && lastTranscript && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-dark rounded-lg px-3 py-2 max-w-48"
        >
          <p className="text-xs text-terminal-pink truncate">"{lastTranscript}"</p>
        </motion.div>
      )}
      
      <div className="flex gap-2">
        {/* Settings button */}
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="p-3 rounded-full glass border border-primary/30 hover:border-primary/60 transition-colors"
        >
          <Settings className="w-5 h-5 text-primary" />
        </button>
        
        {/* Voice button */}
        <motion.button
          onClick={isListening ? stopListening : startListening}
          className={`p-3 rounded-full transition-colors ${
            isListening 
              ? 'bg-terminal-pink/20 border border-terminal-pink animate-pulse' 
              : 'glass border border-terminal-pink/30 hover:border-terminal-pink/60'
          }`}
          whileTap={{ scale: 0.95 }}
        >
          {isListening ? (
            <MicOff className="w-5 h-5 text-terminal-pink" />
          ) : (
            <Mic className="w-5 h-5 text-terminal-pink" />
          )}
        </motion.button>
      </div>
    </div>
  );
};
