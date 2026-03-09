import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal, FolderOpen, Globe, Settings, Camera, Music,
  Video, FileText, Code, Calculator, Clock, Calendar,
  Download, Cloud, Lock, Cpu, Wifi, Database,
  Search, Grid3X3, List, ExternalLink, Zap
} from 'lucide-react';
import { appLauncherBridge, InstalledApp } from '@/lib/native/bridge';

export const AppsDrawer = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [installedApps, setInstalledApps] = useState<InstalledApp[]>([]);
  const [loading, setLoading] = useState(true);

  // Load installed apps from native bridge
  useEffect(() => {
    const loadApps = async () => {
      setLoading(true);
      const apps = await appLauncherBridge.getInstalledApps();
      setInstalledApps(apps);
      setLoading(false);
    };
    loadApps();
  }, []);

  const getIcon = (category: string) => {
    const icons: Record<string, React.ReactNode> = {
      'System': <Settings className="w-6 h-6 text-muted-foreground" />,
      'Internet': <Globe className="w-6 h-6 text-secondary" />,
      'Media': <Music className="w-6 h-6 text-accent" />,
      'Development': <Code className="w-6 h-6 text-primary" />,
      'Communication': <Wifi className="w-6 h-6 text-terminal-cyan" />,
      'Social': <Wifi className="w-6 h-6 text-terminal-pink" />,
      'Navigation': <Globe className="w-6 h-6 text-terminal-amber" />,
    };
    return icons[category] || <Zap className="w-6 h-6 text-muted-foreground" />;
  };

  const getColorClass = (category: string) => {
    const colors: Record<string, string> = {
      'System': 'text-muted-foreground',
      'Internet': 'text-secondary',
      'Media': 'text-accent',
      'Development': 'text-primary',
      'Communication': 'text-terminal-cyan',
      'Social': 'text-terminal-pink',
      'Navigation': 'text-terminal-amber',
    };
    return colors[category] || 'text-muted-foreground';
  };

  const filteredApps = installedApps.filter(app =>
    app.appName.toLowerCase().includes(search.toLowerCase()) ||
    app.category.toLowerCase().includes(search.toLowerCase()) ||
    app.packageName.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [...new Set(installedApps.map(a => a.category))];

  const handleLaunchApp = async (packageName: string) => {
    await appLauncherBridge.launchApp(packageName);
  };

  const formatSize = (bytes: number) => {
    if (bytes > 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`;
    return `${(bytes / 1024 / 1024).toFixed(0)} MB`;
  };

  return (
    <div className="h-full flex flex-col max-h-[70vh]">
      {/* Header */}
      <div className="p-4 border-b border-primary/20 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg text-glow-amber">APPS & TOOLS</h2>
          <div className="flex gap-1">
            <button
              onClick={() => setView('grid')}
              className={`p-2 rounded ${view === 'grid' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-2 rounded ${view === 'list' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-input border border-primary/20">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search apps..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <span className="text-[10px] text-muted-foreground">{filteredApps.length} apps</span>
        </div>
      </div>

      {/* Apps */}
      <div className="flex-1 overflow-y-auto p-4">
        {view === 'grid' ? (
          <div className="grid grid-cols-4 gap-3">
            {filteredApps.map((app, i) => (
              <motion.button
                key={app.packageName}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleLaunchApp(app.packageName)}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card/30 border border-primary/10 hover:border-primary/30 hover:box-glow transition-all"
              >
                <div className={getColorClass(app.category)}>
                  {getIcon(app.category)}
                </div>
                <span className="text-xs truncate w-full text-center">{app.appName}</span>
                {app.isSystemApp && (
                  <span className="text-[8px] text-muted-foreground">system</span>
                )}
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {categories.map(category => (
              <div key={category}>
                <h3 className="text-xs text-muted-foreground font-display mb-2">{category.toUpperCase()}</h3>
                <div className="space-y-1">
                  {filteredApps
                    .filter(app => app.category === category)
                    .map((app, i) => (
                      <motion.button
                        key={app.packageName}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.02 }}
                        onClick={() => handleLaunchApp(app.packageName)}
                        className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-primary/10 transition-all group"
                      >
                        <div className={getColorClass(app.category)}>
                          {getIcon(app.category)}
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <span className="text-sm block truncate">{app.appName}</span>
                          <span className="text-[10px] text-muted-foreground">{app.packageName}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground">{formatSize(app.size)}</span>
                        <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
                      </motion.button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
