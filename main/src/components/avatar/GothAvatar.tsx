import { useState, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { MessageSquare, Bell, Image, X, Sparkles } from 'lucide-react';

interface GothAvatarProps {
  isTyping?: boolean;
  onSendMessage?: (message: string) => void;
  onShowNotifications?: () => void;
  onDropImage?: (imageUrl: string) => void;
}

export const GothAvatar = ({ 
  isTyping = false, 
  onSendMessage,
  onShowNotifications,
  onDropImage 
}: GothAvatarProps) => {
  const [position, setPosition] = useState({ x: 50, y: window.innerHeight - 200 });
  const [isWalking, setIsWalking] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  
  const x = useMotionValue(position.x);
  const y = useMotionValue(position.y);
  
  // Random idle movement
  useEffect(() => {
    const idleInterval = setInterval(() => {
      if (!isTyping && Math.random() > 0.7) {
        const newX = Math.max(50, Math.min(window.innerWidth - 100, position.x + (Math.random() - 0.5) * 100));
        setFacingRight(newX > position.x);
        setIsWalking(true);
        setPosition(prev => ({ ...prev, x: newX }));
        setTimeout(() => setIsWalking(false), 1000);
      }
    }, 5000);
    
    return () => clearInterval(idleInterval);
  }, [position.x, isTyping]);

  // Random speech bubbles
  useEffect(() => {
    const phrases = [
      "Need help with something?",
      "I love the dark aesthetic...",
      "Let's create something cool",
      "Typing in the void...",
      "The matrix has you...",
      "*adjusts piercings*",
      "Green code is my vibe",
    ];
    
    const speechInterval = setInterval(() => {
      if (Math.random() > 0.85 && !speechBubble) {
        const phrase = phrases[Math.floor(Math.random() * phrases.length)];
        setSpeechBubble(phrase);
        setIsSpeaking(true);
        setTimeout(() => {
          setSpeechBubble(null);
          setIsSpeaking(false);
        }, 3000);
      }
    }, 8000);
    
    return () => clearInterval(speechInterval);
  }, [speechBubble]);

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

  const speak = (message: string) => {
    setSpeechBubble(message);
    setIsSpeaking(true);
    setTimeout(() => {
      setSpeechBubble(null);
      setIsSpeaking(false);
    }, 3000);
  };

  const handleNotifications = () => {
    speak("Pulling down notifications~");
    onShowNotifications?.();
    setShowMenu(false);
  };

  const handleDropImage = () => {
    speak("Here's something for you!");
    onDropImage?.('/placeholder.svg');
    setShowMenu(false);
  };

  const handleChat = () => {
    speak("Let's chat!");
    onSendMessage?.("Hey there! What's on your mind?");
    setShowMenu(false);
  };

  return (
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
      {speechBubble && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-2 rounded-lg glass border border-terminal-pink/50 text-xs text-terminal-pink"
          style={{ boxShadow: '0 0 15px hsl(330 100% 65% / 0.3)' }}
        >
          {speechBubble}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 glass border-r border-b border-terminal-pink/50" />
        </motion.div>
      )}

      {/* Context Menu */}
      {showMenu && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-32 left-1/2 -translate-x-1/2 glass-dark rounded-lg border border-terminal-pink/30 p-2 space-y-1"
        >
          <button
            onClick={handleChat}
            className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full"
          >
            <MessageSquare className="w-3 h-3 text-terminal-pink" />
            Chat
          </button>
          <button
            onClick={handleNotifications}
            className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full"
          >
            <Bell className="w-3 h-3 text-terminal-pink" />
            Notifications
          </button>
          <button
            onClick={handleDropImage}
            className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-terminal-pink/20 text-xs text-foreground w-full"
          >
            <Image className="w-3 h-3 text-terminal-pink" />
            Drop Image
          </button>
          <button
            onClick={() => setShowMenu(false)}
            className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-destructive/20 text-xs text-muted-foreground w-full"
          >
            <X className="w-3 h-3" />
            Close
          </button>
        </motion.div>
      )}

      {/* Avatar Container */}
      <motion.div
        className="relative cursor-grab active:cursor-grabbing"
        onClick={() => setShowMenu(!showMenu)}
        animate={{
          scaleX: facingRight ? 1 : -1,
        }}
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 blur-xl bg-terminal-pink/20 rounded-full" />
        
        {/* Avatar Body - Taller, slimmer, more realistic cyberpunk */}
        <svg
          width="70"
          height="140"
          viewBox="0 0 70 140"
          className="relative"
        >
          <defs>
            {/* Neon glow filters */}
            <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(280 20% 8%)" />
              <stop offset="100%" stopColor="hsl(280 30% 5%)" />
            </linearGradient>
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(25 25% 85%)" />
              <stop offset="100%" stopColor="hsl(25 20% 78%)" />
            </linearGradient>
            <linearGradient id="clothingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(280 25% 12%)" />
              <stop offset="100%" stopColor="hsl(280 30% 6%)" />
            </linearGradient>
          </defs>

          {/* Hair - Long flowing cyberpunk style */}
          <motion.g
            animate={isWalking ? { rotate: [-1.5, 1.5, -1.5] } : { rotate: 0 }}
            transition={{ duration: 0.4, repeat: isWalking ? Infinity : 0 }}
            style={{ transformOrigin: '35px 18px' }}
          >
            {/* Back hair strands */}
            <path
              d="M18 22 Q12 50 14 95 Q18 100 24 95 L28 45 Z"
              fill="url(#hairGradient)"
            />
            <path
              d="M52 22 Q58 50 56 95 Q52 100 46 95 L42 45 Z"
              fill="url(#hairGradient)"
            />
            {/* Neon streaks with glow */}
            <path
              d="M16 28 Q13 55 15 90"
              stroke="hsl(160 100% 50%)"
              strokeWidth="2"
              fill="none"
              filter="url(#neonGlow)"
              opacity="0.9"
            />
            <path
              d="M54 28 Q57 55 55 90"
              stroke="hsl(280 100% 65%)"
              strokeWidth="2"
              fill="none"
              filter="url(#neonGlow)"
              opacity="0.9"
            />
            {/* Cyan accent strand */}
            <path
              d="M20 30 Q17 50 19 85"
              stroke="hsl(185 100% 55%)"
              strokeWidth="1.5"
              fill="none"
              filter="url(#neonGlow)"
              opacity="0.7"
            />
          </motion.g>

          {/* Head - More realistic proportions */}
          <ellipse cx="35" cy="24" rx="14" ry="16" fill="url(#skinGradient)" />
          
          {/* Jaw definition */}
          <path
            d="M21 24 Q21 36 35 40 Q49 36 49 24"
            fill="url(#skinGradient)"
          />
          
          {/* Front hair/bangs - sleek cyberpunk */}
          <path
            d="M21 18 Q28 6 35 8 Q42 6 49 18 Q46 22 42 19 Q38 14 35 16 Q32 14 28 19 Q24 22 21 18"
            fill="url(#hairGradient)"
          />
          {/* Side bangs - asymmetric */}
          <path d="M21 18 Q18 32 22 42" stroke="url(#hairGradient)" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M49 18 Q52 30 48 38" stroke="url(#hairGradient)" strokeWidth="5" fill="none" strokeLinecap="round" />
          
          {/* Eyes - More detailed and expressive */}
          <g>
            {/* Eye sockets/shadow */}
            <ellipse cx="28" cy="26" rx="5" ry="4" fill="hsl(280 20% 75%)" opacity="0.3" />
            <ellipse cx="42" cy="26" rx="5" ry="4" fill="hsl(280 20% 75%)" opacity="0.3" />
            {/* Eye whites */}
            <ellipse cx="28" cy="26" rx="4.5" ry="3.5" fill="white" />
            <ellipse cx="42" cy="26" rx="4.5" ry="3.5" fill="white" />
            {/* Irises - cybernetic purple with inner glow */}
            <motion.ellipse
              cx="28"
              cy="26"
              rx="2.8"
              ry="3"
              fill="hsl(280 90% 55%)"
              animate={isTyping ? { cy: [26, 24.5, 26] } : {}}
              transition={{ duration: 0.4, repeat: isTyping ? Infinity : 0 }}
            />
            <motion.ellipse
              cx="42"
              cy="26"
              rx="2.8"
              ry="3"
              fill="hsl(280 90% 55%)"
              animate={isTyping ? { cy: [26, 24.5, 26] } : {}}
              transition={{ duration: 0.4, repeat: isTyping ? Infinity : 0 }}
            />
            {/* Cybernetic iris detail */}
            <circle cx="28" cy="26" r="2" fill="hsl(280 100% 40%)" />
            <circle cx="42" cy="26" r="2" fill="hsl(280 100% 40%)" />
            {/* Pupils */}
            <circle cx="28" cy="26" r="1.2" fill="black" />
            <circle cx="42" cy="26" r="1.2" fill="black" />
            {/* Eye shine - dual highlights */}
            <circle cx="29.2" cy="25" r="0.8" fill="white" opacity="0.95" />
            <circle cx="43.2" cy="25" r="0.8" fill="white" opacity="0.95" />
            <circle cx="27" cy="27" r="0.4" fill="white" opacity="0.5" />
            <circle cx="41" cy="27" r="0.4" fill="white" opacity="0.5" />
          </g>
          
          {/* Eyebrows - sharp and defined */}
          <path d="M23 21 Q28 19 33 21" stroke="hsl(280 25% 15%)" strokeWidth="1.2" fill="none" />
          <path d="M37 21 Q42 19 47 21" stroke="hsl(280 25% 15%)" strokeWidth="1.2" fill="none" />
          
          {/* Eyeliner - dramatic wing */}
          <path d="M23 25 Q25 23 28 24.5" stroke="black" strokeWidth="0.8" fill="none" />
          <path d="M21 24 L23 25" stroke="black" strokeWidth="0.6" fill="none" />
          <path d="M47 25 Q45 23 42 24.5" stroke="black" strokeWidth="0.8" fill="none" />
          <path d="M49 24 L47 25" stroke="black" strokeWidth="0.6" fill="none" />
          
          {/* Cybernetic implant - eyebrow */}
          <rect x="22" cy="20" width="4" height="1.5" rx="0.5" fill="hsl(220 20% 25%)" />
          <circle cx="23" cy="20.75" r="0.6" fill="hsl(160 100% 50%)" filter="url(#neonGlow)" />
          <circle cx="25" cy="20.75" r="0.4" fill="hsl(160 100% 50%)" filter="url(#neonGlow)" />
          
          {/* Nose - subtle and refined */}
          <path d="M35 28 L34 34 Q35 35.5 36 34" stroke="hsl(25 15% 70%)" strokeWidth="0.8" fill="none" />
          {/* Nose piercing - small stud */}
          <circle cx="37" cy="33" r="0.8" fill="hsl(160 100% 50%)" filter="url(#neonGlow)" />
          
          {/* Lips - fuller, defined */}
          <motion.path
            d="M30 38 Q35 39.5 40 38 Q37 42 35 42 Q33 42 30 38"
            fill="hsl(330 50% 35%)"
            animate={isSpeaking ? { d: ["M30 38 Q35 39.5 40 38 Q37 42 35 42 Q33 42 30 38", "M30 38 Q35 41 40 38 Q37 44 35 44 Q33 44 30 38"] } : {}}
            transition={{ duration: 0.15, repeat: isSpeaking ? Infinity : 0 }}
          />
          {/* Lip highlight */}
          <path d="M32 38.5 Q35 39 38 38.5" stroke="hsl(330 40% 45%)" strokeWidth="0.5" fill="none" opacity="0.6" />
          {/* Lip piercing - ring */}
          <circle cx="32" cy="41" r="1.2" fill="none" stroke="hsl(0 0% 70%)" strokeWidth="0.8" />
          <circle cx="31.2" cy="41.5" r="0.5" fill="hsl(0 0% 80%)" />
          
          {/* Neck - slender */}
          <path d="M30 42 L30 52 Q35 54 40 52 L40 42" fill="url(#skinGradient)" />
          
          {/* Choker - cyberpunk tech */}
          <rect x="27" y="48" width="16" height="5" fill="hsl(280 25% 8%)" rx="1" />
          <rect x="29" y="49" width="12" height="3" fill="hsl(220 20% 12%)" rx="0.5" />
          {/* Choker circuitry */}
          <line x1="30" y1="50.5" x2="40" y2="50.5" stroke="hsl(160 100% 50%)" strokeWidth="0.5" filter="url(#neonGlow)" />
          <circle cx="35" cy="50.5" r="1.5" fill="hsl(160 100% 50%)" filter="url(#neonGlow)" />
          <circle cx="31" cy="50.5" r="0.6" fill="hsl(185 100% 55%)" filter="url(#neonGlow)" />
          <circle cx="39" cy="50.5" r="0.6" fill="hsl(185 100% 55%)" filter="url(#neonGlow)" />
          
          {/* Body - slim cyberpunk outfit */}
          <path
            d="M24 53 Q20 58 18 75 L18 100 Q25 105 35 105 Q45 105 52 100 L52 75 Q50 58 46 53 Q42 51 35 51 Q28 51 24 53"
            fill="url(#clothingGradient)"
          />
          
          {/* Outfit details - tech mesh pattern */}
          <g opacity="0.4">
            <line x1="24" y1="58" x2="46" y2="58" stroke="hsl(160 100% 50%)" strokeWidth="0.3" />
            <line x1="22" y1="68" x2="48" y2="68" stroke="hsl(160 100% 50%)" strokeWidth="0.3" />
            <line x1="20" y1="78" x2="50" y2="78" stroke="hsl(160 100% 50%)" strokeWidth="0.3" />
            <line x1="19" y1="88" x2="51" y2="88" stroke="hsl(160 100% 50%)" strokeWidth="0.3" />
          </g>
          
          {/* Neckline detail */}
          <path d="M28 53 Q35 58 42 53" stroke="hsl(280 100% 60%)" strokeWidth="0.8" fill="none" filter="url(#neonGlow)" opacity="0.6" />
          
          {/* Shoulder circuitry */}
          <circle cx="22" cy="58" r="1" fill="hsl(185 100% 55%)" filter="url(#neonGlow)" />
          <circle cx="48" cy="58" r="1" fill="hsl(185 100% 55%)" filter="url(#neonGlow)" />
          
          {/* Arms - slender */}
          <motion.g
            animate={isTyping ? { rotate: [-4, 4, -4] } : isWalking ? { rotate: [-8, 8, -8] } : { rotate: 0 }}
            transition={{ duration: isTyping ? 0.12 : 0.35, repeat: (isTyping || isWalking) ? Infinity : 0 }}
            style={{ transformOrigin: '22px 56px' }}
          >
            <path d="M22 55 Q14 68 17 88" stroke="url(#skinGradient)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            {/* Tech bracelet */}
            <rect x="14" y="82" width="7" height="4" fill="hsl(220 20% 15%)" rx="1" />
            <line x1="15" y1="84" x2="20" y2="84" stroke="hsl(160 100% 50%)" strokeWidth="0.8" filter="url(#neonGlow)" />
          </motion.g>
          <motion.g
            animate={isTyping ? { rotate: [4, -4, 4] } : isWalking ? { rotate: [8, -8, 8] } : { rotate: 0 }}
            transition={{ duration: isTyping ? 0.12 : 0.35, repeat: (isTyping || isWalking) ? Infinity : 0 }}
            style={{ transformOrigin: '48px 56px' }}
          >
            <path d="M48 55 Q56 68 53 88" stroke="url(#skinGradient)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            {/* Tech bracelet */}
            <rect x="49" y="82" width="7" height="4" fill="hsl(220 20% 15%)" rx="1" />
            <line x1="50" y1="84" x2="55" y2="84" stroke="hsl(280 100% 65%)" strokeWidth="0.8" filter="url(#neonGlow)" />
          </motion.g>
          
          {/* Legs - slim fitted pants */}
          <motion.g
            animate={isWalking ? { rotate: [-12, 12, -12] } : { rotate: 0 }}
            transition={{ duration: 0.35, repeat: isWalking ? Infinity : 0 }}
            style={{ transformOrigin: '30px 100px' }}
          >
            <path d="M30 100 L26 135" stroke="hsl(280 25% 10%)" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Boot with heel */}
            <path d="M21 133 L26 133 L28 136 L22 138 L19 136 Z" fill="hsl(280 30% 5%)" />
            <line x1="22" y1="135" x2="27" y2="135" stroke="hsl(160 100% 50%)" strokeWidth="0.5" filter="url(#neonGlow)" />
          </motion.g>
          <motion.g
            animate={isWalking ? { rotate: [12, -12, 12] } : { rotate: 0 }}
            transition={{ duration: 0.35, repeat: isWalking ? Infinity : 0 }}
            style={{ transformOrigin: '40px 100px' }}
          >
            <path d="M40 100 L44 135" stroke="hsl(280 25% 10%)" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Boot with heel */}
            <path d="M39 133 L44 133 L48 136 L48 138 L42 136 Z" fill="hsl(280 30% 5%)" />
            <line x1="40" y1="135" x2="47" y2="135" stroke="hsl(160 100% 50%)" strokeWidth="0.5" filter="url(#neonGlow)" />
          </motion.g>
        </svg>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            className="absolute -right-2 top-1/2 flex gap-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Sparkles className="w-4 h-4 text-terminal-pink animate-pulse" />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};
