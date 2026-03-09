import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.4d6fc6181ce247e98e4c0cb401a9c831',
  appName: 'NexusOS',
  webDir: 'dist',
  server: {
    url: 'https://4d6fc618-1ce2-47e9-8e4c-0cb401a9c831.lovableproject.com?forceHideBadge=true',
    cleartext: true,
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_icon',
      iconColor: '#00ff88',
    },
  },
  android: {
    // DSU launcher intent category
    appendUserAgent: 'NexusOS/1.0',
    allowMixedContent: true,
    webContentsDebuggingEnabled: true,
  },
};

export default config;
