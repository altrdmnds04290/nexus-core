import { motion } from 'framer-motion';
import { 
  Twitter, Github, MessageCircle, Youtube, Instagram,
  Link2, Plus, RefreshCw, Bell, Settings, ExternalLink
} from 'lucide-react';

interface SocialAccount {
  id: string;
  platform: string;
  username: string;
  icon: React.ReactNode;
  color: string;
  connected: boolean;
  notifications: number;
}

export const SocialDrawer = () => {
  const accounts: SocialAccount[] = [
    { id: '1', platform: 'X / Twitter', username: '@nexus_user', icon: <Twitter className="w-5 h-5" />, color: 'text-foreground', connected: true, notifications: 3 },
    { id: '2', platform: 'GitHub', username: 'nexus-dev', icon: <Github className="w-5 h-5" />, color: 'text-foreground', connected: true, notifications: 12 },
    { id: '3', platform: 'Discord', username: 'NexusOS#1337', icon: <MessageCircle className="w-5 h-5" />, color: 'text-[hsl(235,86%,65%)]', connected: true, notifications: 7 },
    { id: '4', platform: 'YouTube', username: 'NexusOS', icon: <Youtube className="w-5 h-5" />, color: 'text-destructive', connected: false, notifications: 0 },
    { id: '5', platform: 'Instagram', username: 'nexus.os', icon: <Instagram className="w-5 h-5" />, color: 'text-terminal-pink', connected: false, notifications: 0 },
  ];

  const feeds = [
    { id: '1', platform: 'GitHub', content: 'New commit pushed to nexus-core/main', time: '2m ago', type: 'commit' },
    { id: '2', platform: 'Twitter', content: 'NexusOS v1.0 released! 🚀', time: '15m ago', type: 'post' },
    { id: '3', platform: 'Discord', content: '5 new messages in #general', time: '1h ago', type: 'message' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-secondary/20 box-glow-cyan">
              <Link2 className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <h2 className="font-display text-lg text-glow-cyan">SOCIAL HUB</h2>
              <p className="text-xs text-muted-foreground">Connected Platforms</p>
            </div>
          </div>
          <button className="p-2 rounded-lg border border-primary/20 hover:border-primary/50 transition-all">
            <RefreshCw className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Connected accounts */}
      <div className="p-4 border-b border-primary/20">
        <h3 className="text-xs text-muted-foreground font-display mb-3">ACCOUNTS</h3>
        <div className="space-y-2">
          {accounts.map((account, i) => (
            <motion.div
              key={account.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                account.connected 
                  ? 'bg-card/50 border-primary/20 hover:border-primary/40' 
                  : 'border-dashed border-muted hover:border-primary/30'
              }`}
            >
              <div className={account.color}>{account.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{account.platform}</div>
                <div className="text-xs text-muted-foreground truncate">{account.username}</div>
              </div>
              {account.connected ? (
                <>
                  {account.notifications > 0 && (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20">
                      <Bell className="w-3 h-3 text-primary" />
                      <span className="text-xs text-primary">{account.notifications}</span>
                    </div>
                  )}
                  <button className="p-1.5 rounded hover:bg-primary/10">
                    <Settings className="w-4 h-4 text-muted-foreground" />
                  </button>
                </>
              ) : (
                <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-all">
                  <Plus className="w-3 h-3" />
                  <span className="text-xs">Connect</span>
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Activity feed */}
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="text-xs text-muted-foreground font-display mb-3">ACTIVITY FEED</h3>
        <div className="space-y-3">
          {feeds.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-3 rounded-lg bg-card/30 border border-primary/10 hover:border-primary/30 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-secondary font-display mb-1">{item.platform}</div>
                  <p className="text-sm truncate">{item.content}</p>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
