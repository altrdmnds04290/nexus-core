import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import { NyxProvider } from '../nyx/NyxProvider';
import { NyxAvatar } from '../nyx/NyxAvatar';
import { DroppedImage } from './DroppedImage';

interface AvatarContextType {
  isTyping: boolean;
  setIsTyping: (typing: boolean) => void;
  sendAvatarMessage: (message: string) => void;
  avatarMessages: string[];
}

const AvatarContext = createContext<AvatarContextType | null>(null);

export const useAvatar = () => {
  const context = useContext(AvatarContext);
  if (!context) {
    throw new Error('useAvatar must be used within AvatarProvider');
  }
  return context;
};

interface DroppedImageData {
  id: string;
  src: string;
  position: { x: number; y: number };
}

export const AvatarProvider = ({ children }: { children: ReactNode }) => {
  const [isTyping, setIsTyping] = useState(false);
  const [avatarMessages, setAvatarMessages] = useState<string[]>([]);
  const [droppedImages, setDroppedImages] = useState<DroppedImageData[]>([]);
  const [showNotificationPull, setShowNotificationPull] = useState(false);

  const sendAvatarMessage = useCallback((message: string) => {
    setAvatarMessages(prev => [...prev, message]);
  }, []);

  const handleDropImage = useCallback((imageUrl: string) => {
    const newImage: DroppedImageData = {
      id: Date.now().toString(),
      src: imageUrl,
      position: {
        x: Math.random() * (window.innerWidth - 200) + 50,
        y: Math.random() * (window.innerHeight - 300) + 100,
      },
    };
    setDroppedImages(prev => [...prev, newImage]);
  }, []);

  const handleShowNotifications = useCallback(() => {
    setShowNotificationPull(true);
    setTimeout(() => setShowNotificationPull(false), 3000);
  }, []);

  const removeDroppedImage = useCallback((id: string) => {
    setDroppedImages(prev => prev.filter(img => img.id !== id));
  }, []);

  return (
    <AvatarContext.Provider value={{ isTyping, setIsTyping, sendAvatarMessage, avatarMessages }}>
      <NyxProvider>
        {children}
        
        {/* Nyx Avatar - New system with voice & customization */}
        <NyxAvatar
          onSendMessage={sendAvatarMessage}
          onShowNotifications={handleShowNotifications}
          onDropImage={handleDropImage}
        />

        {/* Dropped Images */}
        <AnimatePresence>
          {droppedImages.map(img => (
            <DroppedImage
              key={img.id}
              src={img.src}
              position={img.position}
              onClose={() => removeDroppedImage(img.id)}
            />
          ))}
        </AnimatePresence>

        {/* Notification Pull Effect */}
        <AnimatePresence>
          {showNotificationPull && (
            <div className="fixed inset-x-0 top-0 z-[95]">
              <div className="mx-auto max-w-md p-4 glass-dark rounded-b-2xl border-b border-x border-terminal-pink/30">
                <p className="text-xs text-terminal-pink font-display text-center mb-2">NOTIFICATIONS</p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50 border border-primary/20">
                    <p className="text-xs text-muted-foreground">System: NexusOS running smoothly</p>
                  </div>
                  <div className="p-2 rounded bg-card/50 border border-terminal-pink/20">
                    <p className="text-xs text-terminal-pink">Nyx: Hey, I pulled these for you~</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </NyxProvider>
    </AvatarContext.Provider>
  );
};
