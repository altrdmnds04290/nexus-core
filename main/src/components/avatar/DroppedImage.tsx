import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface DroppedImageProps {
  src: string;
  onClose: () => void;
  position: { x: number; y: number };
}

export const DroppedImage = ({ src, onClose, position }: DroppedImageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: -50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0 }}
      className="fixed z-[90] glass-dark rounded-lg border border-terminal-pink/30 p-2 shadow-lg"
      style={{ left: position.x, top: position.y }}
      drag
      dragMomentum={false}
    >
      <button
        onClick={onClose}
        className="absolute -top-2 -right-2 p-1 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/80"
      >
        <X className="w-3 h-3" />
      </button>
      <img
        src={src}
        alt="Dropped by avatar"
        className="w-32 h-32 object-cover rounded"
        style={{ boxShadow: '0 0 20px hsl(330 100% 65% / 0.3)' }}
      />
      <p className="text-xs text-terminal-pink mt-1 text-center font-display">From Nyx~</p>
    </motion.div>
  );
};
