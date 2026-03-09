import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, HardDrive, Wifi, Battery, Terminal, 
  FolderOpen, MessageSquare, Globe, Trash2,
  Pin, X
} from 'lucide-react';

interface PinnedApp {
  id: string;
  name: string;
  icon: React.ReactNode;
}

interface TaskbarProps {
  onOpenDrawer: (drawer: 'left' | 'right' | 'top' | 'bottom') => void;
}

export const Taskbar = ({ onOpenDrawer }: TaskbarProps) => {
  const [ramUsage, setRamUsage] = useState(62);
  const [cpuUsage, setCpuUsage] = useState(28);
  const [battery] = useState(87);
  const [time, setTime] = useState(new Date());
  const [pinnedApps, setPinnedApps] = useState<PinnedApp[]>([
    { id: 'terminal', name: 'Terminal', icon: <Terminal className="w-4 h-4" /> },
    { id: 'files', name: 'Files', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'browser', name: 'Browser', icon: <Globe className="w-4 h-4" /> },
  ]);
  const [showClearMenu, setShowClearMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const ramTimer = setInterval(() => {
      setRamUsage(prev => Math.min(95, Math.max(40, prev + (Math.random() - 0.5) * 5)));
      setCpuUsage(prev => Math.min(100, Math.max(5, prev + (Math.random() - 0.5) * 10)));
    }, 2000);
    return () => {
      clearInterval(timer);
      clearInterval(ramTimer);
    };
  }, []);

  const clearCache = () => {
    setRamUsage(35);
    setCpuUsage(12);
    setShowClearMenu(false);
  };

  const unpinApp = (id: string) => {
    setPinnedApps(prev => prev.filter(app => app.id !== id));
  };

  return (
    <motion.div 
      className="h-14 glass border-t border-primary/20 flex items-center justify-between px-3 gap-2"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 20 }}
    >
      {/* System stats */}
      <div className="flex items-center gap-3">
        {/* RAM */}
        <button 
          onClick={() => setShowClearMenu(!showClearMenu)}
          className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-primary/10 transition-colors relative"
        >
          <HardDrive className="w-4 h-4 text-terminal-cyan" />
          <div className="flex flex-col items-start">
            <span className="text-[10px] text-muted-foreground">RAM</span>
            <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary to-terminal-cyan"
                animate={{ width: `${ramUsage}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
          <span className="text-xs text-foreground">{Math.round(ramUsage)}%</span>
          
          <AnimatePresence>
            {showClearMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-full left-0 mb-2 glass rounded-lg p-2 min-w-[140px] box-glow"
              >
                <button
                  onClick={clearCache}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded hover:bg-primary/20 text-sm"
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                  Clear Cache
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* CPU */}
        <div className="flex items-center gap-1.5 px-2 py-1">
          <Cpu className="w-4 h-4 text-terminal-amber" />
          <div className="flex flex-col items-start">
            <span className="text-[10px] text-muted-foreground">CPU</span>
            <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div 
                className={`h-full ${cpuUsage > 80 ? 'bg-destructive' : 'bg-gradient-to-r from-terminal-amber to-primary'}`}
                animate={{ width: `${cpuUsage}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
          <span className="text-xs text-foreground">{Math.round(cpuUsage)}%</span>
        </div>
      </div>

      {/* Pinned apps */}
      <div className="flex items-center gap-1 flex-1 justify-center">
        {pinnedApps.map((app) => (
          <motion.div
            key={app.id}
            className="relative group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className="p-2 rounded-lg bg-card/50 border border-primary/20 hover:border-primary/50 hover:box-glow transition-all">
              {app.icon}
            </button>
            <button
              onClick={() => unpinApp(app.id)}
              className="absolute -top-1 -right-1 p-0.5 rounded-full bg-destructive opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="w-2 h-2" />
            </button>
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {app.name}
            </span>
          </motion.div>
        ))}
        
        <button 
          onClick={() => onOpenDrawer('top')}
          className="p-2 rounded-lg border border-dashed border-primary/30 hover:border-primary/60 text-muted-foreground hover:text-primary transition-all"
        >
          <Pin className="w-4 h-4" />
        </button>
      </div>

      {/* Status icons */}
      <div className="flex items-center gap-3">
        <Wifi className="w-4 h-4 text-primary" />
        <div className="flex items-center gap-1">
          <Battery className="w-4 h-4 text-primary" />
          <span className="text-xs">{battery}%</span>
        </div>
        <div className="text-right">
          <div className="text-sm font-display text-glow">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {time.toLocaleDateString([], { month: 'short', day: 'numeric' })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
