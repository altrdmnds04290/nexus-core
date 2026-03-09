import { useState, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Terminal } from './Terminal';
import { Taskbar } from './Taskbar';
import { AIDrawer } from './drawers/AIDrawer';
import { SocialDrawer } from './drawers/SocialDrawer';
import { AppsDrawer } from './drawers/AppsDrawer';
import { FilesDrawer } from './drawers/FilesDrawer';
import { NyxVoiceButton } from './nyx/NyxVoiceButton';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, X } from 'lucide-react';

type DrawerType = 'left' | 'right' | 'top' | 'bottom' | null;

export const NexusOS = () => {
  const [activeDrawer, setActiveDrawer] = useState<DrawerType>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnd = useCallback((_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100;
    const { offset, velocity } = info;
    
    if (Math.abs(offset.x) > Math.abs(offset.y)) {
      // Horizontal swipe
      if (offset.x > threshold || velocity.x > 500) {
        setActiveDrawer('left');
      } else if (offset.x < -threshold || velocity.x < -500) {
        setActiveDrawer('right');
      }
    } else {
      // Vertical swipe
      if (offset.y > threshold || velocity.y > 500) {
        setActiveDrawer('top');
      } else if (offset.y < -threshold || velocity.y < -500) {
        setActiveDrawer('bottom');
      }
    }
    setIsDragging(false);
  }, []);

  const closeDrawer = () => setActiveDrawer(null);

  const drawerVariants = {
    left: {
      hidden: { x: '-100%' },
      visible: { x: 0 },
    },
    right: {
      hidden: { x: '100%' },
      visible: { x: 0 },
    },
    top: {
      hidden: { y: '-100%' },
      visible: { y: 0 },
    },
    bottom: {
      hidden: { y: '100%' },
      visible: { y: 0 },
    },
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-background matrix-grid">
      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none scanline opacity-30" />
      
      {/* Animated scan line */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan pointer-events-none" />

      {/* Swipe indicators */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Left indicator */}
        <motion.div 
          className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-primary/30"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronRight className="w-6 h-6" />
          <span className="text-xs font-display">AI</span>
        </motion.div>

        {/* Right indicator */}
        <motion.div 
          className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-secondary/30"
          animate={{ x: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs font-display">SOCIAL</span>
          <ChevronLeft className="w-6 h-6" />
        </motion.div>

        {/* Top indicator */}
        <motion.div 
          className="absolute top-2 left-1/2 -translate-x-1/2 flex flex-col items-center text-terminal-amber/30"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6" />
          <span className="text-xs font-display">APPS</span>
        </motion.div>
      </div>

      {/* Main content area - draggable */}
      <motion.div
        className="h-full flex flex-col"
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.2}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        {/* Main terminal area */}
        <div className="flex-1 p-4 pb-0">
          <Terminal />
        </div>

        {/* Taskbar */}
        <Taskbar onOpenDrawer={setActiveDrawer} />
        
        {/* Nyx Voice Controls */}
        <NyxVoiceButton />
      </motion.div>

      {/* Drawer overlays */}
      <AnimatePresence>
        {activeDrawer && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm z-40"
              onClick={closeDrawer}
            />

            {/* Left Drawer - AI */}
            {activeDrawer === 'left' && (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={drawerVariants.left}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="absolute left-0 top-0 bottom-0 w-[85%] max-w-md glass-dark z-50 border-r border-primary/30 box-glow"
              >
                <button 
                  onClick={closeDrawer}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-primary/10 z-10"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
                <AIDrawer />
              </motion.div>
            )}

            {/* Right Drawer - Social */}
            {activeDrawer === 'right' && (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={drawerVariants.right}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="absolute right-0 top-0 bottom-0 w-[85%] max-w-md glass-dark z-50 border-l border-secondary/30 box-glow-cyan"
              >
                <button 
                  onClick={closeDrawer}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-primary/10 z-10"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
                <SocialDrawer />
              </motion.div>
            )}

            {/* Top Drawer - Apps */}
            {activeDrawer === 'top' && (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={drawerVariants.top}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="absolute left-0 right-0 top-0 glass-dark z-50 border-b border-terminal-amber/30 rounded-b-2xl"
              >
                <button 
                  onClick={closeDrawer}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-primary/10 z-10"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
                <AppsDrawer />
              </motion.div>
            )}

            {/* Bottom Drawer - Files */}
            {activeDrawer === 'bottom' && (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={drawerVariants.bottom}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="absolute left-0 right-0 bottom-0 glass-dark z-50 border-t border-primary/30 rounded-t-2xl"
              >
                <button 
                  onClick={closeDrawer}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-primary/10 z-10"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
                <FilesDrawer />
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
