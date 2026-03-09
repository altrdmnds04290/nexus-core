import { useState, useEffect, useCallback } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { Bell, Image, X, Settings, Mic, MicOff, Music, Keyboard } from 'lucide-react';
import { useNyx } from './NyxProvider';
import { useAvatar } from '../avatar/AvatarProvider';
import { NyxSettingsPanel } from './NyxSettingsPanel';
import { useNyxBehaviors } from './NyxAssistantBehaviors';
import { parseNyxIntent, formatNotificationForSpeech } from '@/lib/nyx/nyxAssistant';
import { notificationBridge } from '@/lib/native/bridge';

import ref1 from '@/assets/nyx/reference-1.webp';
import ref2 from '@/assets/nyx/reference-2.webp';
import ref3 from '@/assets/nyx/reference-3.webp';
import ref4 from '@/assets/nyx/reference-4.png';
import ref5 from '@/assets/nyx/reference-5.webp';

const EXPRESSION_IMAGE_MAP: Record<string, string> = {
  'neutral': ref1, 'smirk': ref2, 'smile': ref3, 'happy': ref3,
  'wink': ref4, 'speaking': ref5, 'confident': ref2, 'mischievous': ref4,
  'flirty': ref4, 'curious': ref1, 'focused': ref1, 'excited': ref3,
  'loving': ref3, 'singing': ref3, 'default': ref1,
};

interface NyxAvatarProps {
  onSendMessage?: (message: string) => void;
  onShowNotifications?: () => void;
  onDropImage?: (imageUrl: string) => void;
}

export const NyxAvatar = ({ onSendMessage, onShowNotifications, onDropImage }: NyxAvatarProps) => {
  const {
    appearance, isListening, isSpeaking, startListening, stopListening,
    speak, speechBubble, currentExpression, isVoiceSupported,
    setIsSettingsOpen, lastTranscript,
  } = useNyx();

  const { isTyping: isUserTyping } = useAvatar();

  const {
    currentBehavior, mood, isSinging, currentSong,
    isTypingAlong, notifications, quip,
  } = useNyxBehaviors({ isListening, isSpeaking, speak, isUserTyping });

  const [position, setPosition] = useState({ x: 50, y: window.innerHeight - 230 });
  const [isWalking, setIsWalking] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [localSpeechBubble, setLocalSpeechBubble] = useState<string | null>(null);

  // Expression based on behavior + state
  const effectiveExpression = isSinging ? 'singing' : 
    isTypingAlong ? 'focused' : 
    currentBehavior?.type === 'wave' ? 'happy' :
    currentBehavior?.type === 'dance' ? 'excited' :
    currentExpression;

  const currentImage = EXPRESSION_IMAGE_MAP[effectiveExpression] || EXPRESSION_IMAGE_MAP['default'];

  // Walking from idle behavior
  useEffect(() => {
    if (currentBehavior?.type === 'walk' && !isListening) {
      const newX = Math.max(50, Math.min(window.innerWidth - 100, position.x + (Math.random() - 0.5) * 150));
      setFacingRight(newX > position.x);
      setIsWalking(true);
      setPosition(prev => ({ ...prev, x: newX }));
      setTimeout(() => setIsWalking(false), currentBehavior.duration);
    }
  }, [currentBehavior, isListening]);

  const handleDragEnd = useCallback((_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setPosition({
      x: Math.max(50, Math.min(window.innerWidth - 100, position.x + info.offset.x)),
      y: Math.max(100, Math.min(window.innerHeight - 100, position.y + info.offset.y))
    });
    setIsWalking(false);
  }, [position]);

  const handleDrag = useCallback((_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x !== 0) {
      setFacingRight(info.offset.x > 0);
      setIsWalking(true);
    }
  }, []);

  const showLocalSpeech = (message: string, duration = 3000) => {
    setLocalSpeechBubble(message);
    setTimeout(() => setLocalSpeechBubble(null), duration);
  };

  const handleNotifications = async () => {
    setShowMenu(false);
    const notifs = await notificationBridge.getActiveNotifications();
    if (notifs.length === 0) {
      showLocalSpeech("No notifications right now~");
      speak("No notifications right now");
      return;
    }
    showLocalSpeech(`${notifs.length} notifications!`, 5000);
    onShowNotifications?.();
    // Read the first notification
    const first = notifs[0];
    const speech = formatNotificationForSpeech(first.appName, first.title, first.text);
    speak(speech);
  };

  const handleSing = async () => {
    setShowMenu(false);
    showLocalSpeech("♪ Let me sing for you~ ♪", 4000);
    // The behavior hook handles singing
  };

  const handleChat = () => {
    if (isVoiceSupported) {
      if (isListening) {
        stopListening();
        showLocalSpeech("Okay, I'll stop listening~");
      } else {
        startListening();
        showLocalSpeech("I'm listening! Say 'Hey Nyx...'");
      }
    } else {
      showLocalSpeech("Voice not supported in this browser");
    }
    setShowMenu(false);
  };

  const handleSettings = () => {
    setIsSettingsOpen(true);
    setShowMenu(false);
  };

  const handleDropImage = () => {
    showLocalSpeech("Here's something for you!");
    onDropImage?.('/placeholder.svg');
    setShowMenu(false);
  };

  // Display priority: speech > singing > quip > typing > behavior quip
  const displayBubble = speechBubble || localSpeechBubble || currentSong ||
    (isTypingAlong ? "✍️ typing along..." : null) ||
    quip ||
    (isListening && lastTranscript ? `"${lastTranscript}"` : null);

  return (
    <>
      <motion.div
        className="fixed z-[100] select-none"
        style={{ x: position.x, y: position.y }}
        drag
        dragMomentum={false}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.1 }}
      >
        {/* Speech Bubble */}
        {displayBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap max-w-52 truncate px-3 py-2 rounded-lg glass border border-terminal-pink/50 text-xs text-terminal-pink"
            style={{ boxShadow: '0 0 15px hsl(330 100% 65% / 0.3)' }}
          >
            {displayBubble}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 glass border-r border-b border-terminal-pink/50" />
          </motion.div>
        )}

        {/* Status indicators */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-1">
          {isListening && (
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
              <Mic className="w-3 h-3 text-terminal-pink" />
            </motion.div>
          )}
          {isSinging && (
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>
              <Music className="w-3 h-3 text-accent" />
            </motion.div>
          )}
          {isTypingAlong && (
            <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.5, repeat: Infinity }}>
              <Keyboard className="w-3 h-3 text-secondary" />
            </motion.div>
          )}
          {notifications.length > 0 && (
            <div className="flex items-center gap-0.5 px-1 py-0.5 rounded-full bg-terminal-pink/20">
              <Bell className="w-2.5 h-2.5 text-terminal-pink" />
              <span className="text-[9px] text-terminal-pink">{notifications.length}</span>
            </div>
          )}
        </div>

        {/* Context Menu */}
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -top-52 left-1/2 -translate-x-1/2 glass-dark rounded-lg border border-terminal-pink/30 p-2 space-y-1"
          >
            <button onClick={handleChat} className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full">
              {isListening ? <MicOff className="w-3 h-3 text-destructive" /> : <Mic className="w-3 h-3 text-terminal-pink" />}
              {isListening ? 'Stop Listening' : 'Voice Chat'}
            </button>
            <button onClick={handleSing} className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full">
              <Music className="w-3 h-3 text-accent" />
              Sing a Song
            </button>
            <button onClick={handleSettings} className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full">
              <Settings className="w-3 h-3 text-terminal-pink" />
              Customize
            </button>
            <button onClick={handleNotifications} className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full">
              <Bell className="w-3 h-3 text-terminal-pink" />
              Read Notifications {notifications.length > 0 && `(${notifications.length})`}
            </button>
            <button onClick={handleDropImage} className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full">
              <Image className="w-3 h-3 text-terminal-pink" />
              Drop Image
            </button>
            <button onClick={() => setShowMenu(false)} className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-destructive/20 text-xs text-muted-foreground w-full">
              <X className="w-3 h-3" />
              Close
            </button>
          </motion.div>
        )}

        {/* Avatar Portrait */}
        <motion.div
          className="relative cursor-grab active:cursor-grabbing"
          onClick={() => setShowMenu(!showMenu)}
          animate={{ scaleX: facingRight ? 1 : -1 }}
        >
          {/* Glow Effect - mood-based */}
          <div className={`absolute inset-0 blur-xl rounded-full ${
            mood === 'happy' ? 'bg-terminal-pink/30' :
            mood === 'focused' ? 'bg-secondary/20' :
            mood === 'curious' ? 'bg-accent/20' :
            'bg-terminal-pink/20'
          }`} />

          {/* Portrait */}
          <motion.div
            className="relative w-[84px] h-[118px] rounded-xl overflow-hidden border-2 border-terminal-pink/40"
            style={{ boxShadow: '0 0 20px hsl(330 100% 65% / 0.25), 0 0 40px hsl(280 80% 50% / 0.15)' }}
            animate={
              isSpeaking || isSinging
                ? { scale: [1, 1.03, 1], borderColor: ['hsl(330 100% 65% / 0.4)', 'hsl(330 100% 65% / 0.8)', 'hsl(330 100% 65% / 0.4)'] }
                : isWalking
                ? { y: [0, -3, 0] }
                : currentBehavior?.type === 'dance'
                ? { rotate: [0, 2, -2, 0], y: [0, -4, 0] }
                : currentBehavior?.type === 'wave'
                ? { rotate: [0, 3, -1, 2, 0] }
                : currentBehavior?.type === 'stretch'
                ? { scaleY: [1, 1.02, 1] }
                : { scale: [1, 1.01, 1] }
            }
            transition={{
              duration: isSpeaking || isSinging ? 0.3 : isWalking ? 0.35 :
                currentBehavior?.type === 'dance' ? 0.5 : 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img src={currentImage} alt="Nyx" className="w-full h-full object-cover object-top" draggable={false} />
            {/* Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            {/* Speaking/Singing pulse */}
            {(isSpeaking || isSinging) && (
              <motion.div
                className="absolute inset-0 border-2 border-terminal-pink/60 rounded-xl"
                animate={{ opacity: [0.6, 0, 0.6], scale: [1, 1.08, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
            )}
            {/* Typing indicator overlay */}
            {isTypingAlong && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-secondary"
                animate={{ scaleX: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      <NyxSettingsPanel />
    </>
  );
};
