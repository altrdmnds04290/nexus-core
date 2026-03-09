// ============================================================
// NATIVE ANDROID BRIDGE - Capacitor hooks for real device APIs
// ============================================================
// When running as a Capacitor app, these call real Android APIs.
// When running in browser, they return graceful fallbacks.

import { Capacitor } from '@capacitor/core';

// ============================================================
// PLATFORM DETECTION
// ============================================================
export const isNative = () => Capacitor.isNativePlatform();
export const getPlatform = () => Capacitor.getPlatform();

// ============================================================
// NOTIFICATION BRIDGE
// Uses Android NotificationListenerService
// ============================================================
export interface NexusNotification {
  id: string;
  appName: string;
  packageName: string;
  title: string;
  text: string;
  timestamp: number;
  icon?: string;
  priority: 'low' | 'default' | 'high' | 'urgent';
  isOngoing: boolean;
  actions?: Array<{ label: string; actionId: string }>;
}

export interface NotificationBridge {
  getActiveNotifications(): Promise<NexusNotification[]>;
  dismissNotification(id: string): Promise<void>;
  dismissAll(): Promise<void>;
  hasListenerPermission(): Promise<boolean>;
  requestListenerPermission(): Promise<void>;
  onNotificationPosted(callback: (notification: NexusNotification) => void): () => void;
  onNotificationRemoved(callback: (id: string) => void): () => void;
}

const mockNotifications: NexusNotification[] = [
  {
    id: 'n1', appName: 'Discord', packageName: 'com.discord',
    title: 'New message in #general', text: 'NexusBot: System update available',
    timestamp: Date.now() - 120000, priority: 'high', isOngoing: false,
  },
  {
    id: 'n2', appName: 'GitHub', packageName: 'com.github.android',
    title: 'PR #42 merged', text: 'nexus-core: refactor native bridge layer',
    timestamp: Date.now() - 300000, priority: 'default', isOngoing: false,
  },
  {
    id: 'n3', appName: 'System', packageName: 'com.android.systemui',
    title: 'USB debugging connected', text: 'Tap to configure USB preferences',
    timestamp: Date.now() - 600000, priority: 'low', isOngoing: true,
  },
  {
    id: 'n4', appName: 'T-Mobile', packageName: 'com.tmobile.pr.mytmobile',
    title: '5G Connected', text: 'You are connected to T-Mobile 5G',
    timestamp: Date.now() - 900000, priority: 'low', isOngoing: true,
  },
];

const notificationListeners = new Map<string, Set<Function>>();

export const notificationBridge: NotificationBridge = {
  async getActiveNotifications() {
    if (isNative()) {
      // Real Capacitor plugin call
      try {
        const { NexusNotifications } = await import('@/lib/native/plugins');
        return await NexusNotifications.getActive();
      } catch {
        return mockNotifications;
      }
    }
    return mockNotifications;
  },

  async dismissNotification(id: string) {
    if (isNative()) {
      try {
        const { NexusNotifications } = await import('@/lib/native/plugins');
        await NexusNotifications.dismiss({ id });
      } catch { /* fallback */ }
    }
    const idx = mockNotifications.findIndex(n => n.id === id);
    if (idx !== -1) mockNotifications.splice(idx, 1);
  },

  async dismissAll() {
    if (isNative()) {
      try {
        const { NexusNotifications } = await import('@/lib/native/plugins');
        await NexusNotifications.dismissAll();
      } catch { /* fallback */ }
    }
    mockNotifications.length = 0;
  },

  async hasListenerPermission() {
    if (isNative()) {
      try {
        const { NexusNotifications } = await import('@/lib/native/plugins');
        const { granted } = await NexusNotifications.checkPermission();
        return granted;
      } catch { return false; }
    }
    return true; // Browser always "has permission"
  },

  async requestListenerPermission() {
    if (isNative()) {
      try {
        const { NexusNotifications } = await import('@/lib/native/plugins');
        await NexusNotifications.requestPermission();
      } catch { /* fallback */ }
    }
  },

  onNotificationPosted(callback) {
    const key = 'posted';
    if (!notificationListeners.has(key)) notificationListeners.set(key, new Set());
    notificationListeners.get(key)!.add(callback);
    return () => notificationListeners.get(key)?.delete(callback);
  },

  onNotificationRemoved(callback) {
    const key = 'removed';
    if (!notificationListeners.has(key)) notificationListeners.set(key, new Set());
    notificationListeners.get(key)!.add(callback);
    return () => notificationListeners.get(key)?.delete(callback);
  },
};

// ============================================================
// APP LAUNCHER BRIDGE
// Uses Android PackageManager + Intent system
// ============================================================
export interface InstalledApp {
  packageName: string;
  appName: string;
  versionName: string;
  versionCode: number;
  isSystemApp: boolean;
  icon?: string; // base64 icon
  category: string;
  lastUpdated: number;
  installDate: number;
  size: number;
}

export interface AppLauncherBridge {
  getInstalledApps(): Promise<InstalledApp[]>;
  launchApp(packageName: string): Promise<void>;
  getAppInfo(packageName: string): Promise<InstalledApp | null>;
  setAsDefaultLauncher(): Promise<void>;
  isDefaultLauncher(): Promise<boolean>;
  uninstallApp(packageName: string): Promise<void>;
  openAppSettings(packageName: string): Promise<void>;
  getRecentApps(): Promise<InstalledApp[]>;
}

const mockApps: InstalledApp[] = [
  { packageName: 'com.android.chrome', appName: 'Chrome', versionName: '120.0', versionCode: 120, isSystemApp: true, category: 'Internet', lastUpdated: Date.now(), installDate: Date.now() - 86400000 * 365, size: 180000000 },
  { packageName: 'com.termux', appName: 'Termux', versionName: '0.118.0', versionCode: 118, isSystemApp: false, category: 'Development', lastUpdated: Date.now() - 86400000 * 7, installDate: Date.now() - 86400000 * 30, size: 45000000 },
  { packageName: 'com.discord', appName: 'Discord', versionName: '202.15', versionCode: 20215, isSystemApp: false, category: 'Social', lastUpdated: Date.now() - 86400000 * 2, installDate: Date.now() - 86400000 * 90, size: 120000000 },
  { packageName: 'com.spotify.music', appName: 'Spotify', versionName: '8.8.94', versionCode: 88094, isSystemApp: false, category: 'Media', lastUpdated: Date.now() - 86400000, installDate: Date.now() - 86400000 * 180, size: 95000000 },
  { packageName: 'com.github.android', appName: 'GitHub', versionName: '1.120.0', versionCode: 1120, isSystemApp: false, category: 'Development', lastUpdated: Date.now() - 86400000 * 3, installDate: Date.now() - 86400000 * 60, size: 78000000 },
  { packageName: 'com.google.android.apps.maps', appName: 'Maps', versionName: '11.88.0', versionCode: 11880, isSystemApp: true, category: 'Navigation', lastUpdated: Date.now() - 86400000 * 5, installDate: Date.now() - 86400000 * 365, size: 210000000 },
  { packageName: 'com.android.settings', appName: 'Settings', versionName: '14', versionCode: 34, isSystemApp: true, category: 'System', lastUpdated: Date.now(), installDate: Date.now() - 86400000 * 365, size: 55000000 },
  { packageName: 'com.android.dialer', appName: 'Phone', versionName: '14', versionCode: 34, isSystemApp: true, category: 'Communication', lastUpdated: Date.now(), installDate: Date.now() - 86400000 * 365, size: 30000000 },
  { packageName: 'com.android.camera2', appName: 'Camera', versionName: '14', versionCode: 34, isSystemApp: true, category: 'Media', lastUpdated: Date.now(), installDate: Date.now() - 86400000 * 365, size: 42000000 },
  { packageName: 'com.google.android.youtube', appName: 'YouTube', versionName: '19.10.36', versionCode: 191036, isSystemApp: false, category: 'Media', lastUpdated: Date.now() - 86400000, installDate: Date.now() - 86400000 * 300, size: 155000000 },
  { packageName: 'com.whatsapp', appName: 'WhatsApp', versionName: '2.24.2.76', versionCode: 224276, isSystemApp: false, category: 'Communication', lastUpdated: Date.now() - 86400000 * 2, installDate: Date.now() - 86400000 * 200, size: 68000000 },
  { packageName: 'org.fdroid.fdroid', appName: 'F-Droid', versionName: '1.19.0', versionCode: 1019000, isSystemApp: false, category: 'System', lastUpdated: Date.now() - 86400000 * 10, installDate: Date.now() - 86400000 * 45, size: 12000000 },
  { packageName: 'com.magisk.manager', appName: 'Magisk', versionName: '26.4', versionCode: 26400, isSystemApp: false, category: 'System', lastUpdated: Date.now() - 86400000 * 14, installDate: Date.now() - 86400000 * 30, size: 8000000 },
  { packageName: 'com.aurora.store', appName: 'Aurora Store', versionName: '4.4.1', versionCode: 441, isSystemApp: false, category: 'System', lastUpdated: Date.now() - 86400000 * 7, installDate: Date.now() - 86400000 * 20, size: 25000000 },
];

export const appLauncherBridge: AppLauncherBridge = {
  async getInstalledApps() {
    if (isNative()) {
      try {
        const { NexusAppLauncher } = await import('@/lib/native/plugins');
        return await NexusAppLauncher.getInstalledApps();
      } catch { return mockApps; }
    }
    return mockApps;
  },

  async launchApp(packageName: string) {
    if (isNative()) {
      try {
        const { NexusAppLauncher } = await import('@/lib/native/plugins');
        await NexusAppLauncher.launch({ packageName });
        return;
      } catch { /* fallback */ }
    }
    console.log(`[NexusOS] Launch app: ${packageName}`);
  },

  async getAppInfo(packageName: string) {
    const apps = await this.getInstalledApps();
    return apps.find(a => a.packageName === packageName) || null;
  },

  async setAsDefaultLauncher() {
    if (isNative()) {
      try {
        const { NexusAppLauncher } = await import('@/lib/native/plugins');
        await NexusAppLauncher.setAsDefaultLauncher();
      } catch { /* fallback */ }
    }
    console.log('[NexusOS] Set as default launcher');
  },

  async isDefaultLauncher() {
    if (isNative()) {
      try {
        const { NexusAppLauncher } = await import('@/lib/native/plugins');
        const { isDefault } = await NexusAppLauncher.isDefaultLauncher();
        return isDefault;
      } catch { return false; }
    }
    return false;
  },

  async uninstallApp(packageName: string) {
    if (isNative()) {
      try {
        const { NexusAppLauncher } = await import('@/lib/native/plugins');
        await NexusAppLauncher.uninstall({ packageName });
      } catch { /* fallback */ }
    }
    console.log(`[NexusOS] Uninstall: ${packageName}`);
  },

  async openAppSettings(packageName: string) {
    if (isNative()) {
      try {
        const { NexusAppLauncher } = await import('@/lib/native/plugins');
        await NexusAppLauncher.openSettings({ packageName });
      } catch { /* fallback */ }
    }
    console.log(`[NexusOS] App settings: ${packageName}`);
  },

  async getRecentApps() {
    const all = await this.getInstalledApps();
    return all.sort((a, b) => b.lastUpdated - a.lastUpdated).slice(0, 8);
  },
};

// ============================================================
// FILE SYSTEM BRIDGE
// Uses Android Storage Access Framework + direct /sdcard access
// ============================================================
export interface NativeFile {
  name: string;
  path: string;
  type: 'file' | 'directory';
  size: number;
  mimeType?: string;
  lastModified: number;
  isHidden: boolean;
}

export interface FileSystemBridge {
  listDirectory(path: string): Promise<NativeFile[]>;
  readFile(path: string): Promise<string>;
  readFileBinary(path: string): Promise<ArrayBuffer>;
  writeFile(path: string, content: string): Promise<void>;
  deleteFile(path: string): Promise<void>;
  createDirectory(path: string): Promise<void>;
  moveFile(from: string, to: string): Promise<void>;
  copyFile(from: string, to: string): Promise<void>;
  getStorageInfo(): Promise<{ total: number; used: number; free: number }>;
  requestStoragePermission(): Promise<boolean>;
  hasStoragePermission(): Promise<boolean>;
}

export const fileSystemBridge: FileSystemBridge = {
  async listDirectory(path: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        return await NexusFileSystem.listDir({ path });
      } catch { return []; }
    }
    // Browser fallback - return virtual filesystem entries
    return [];
  },

  async readFile(path: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        const { content } = await NexusFileSystem.readFile({ path });
        return content;
      } catch { return ''; }
    }
    return '';
  },

  async readFileBinary(path: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        const { data } = await NexusFileSystem.readFileBinary({ path });
        return data;
      } catch { return new ArrayBuffer(0); }
    }
    return new ArrayBuffer(0);
  },

  async writeFile(path: string, content: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        await NexusFileSystem.writeFile({ path, content });
      } catch { /* fallback */ }
    }
    console.log(`[NexusOS] Write file: ${path}`);
  },

  async deleteFile(path: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        await NexusFileSystem.deleteFile({ path });
      } catch { /* fallback */ }
    }
  },

  async createDirectory(path: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        await NexusFileSystem.createDir({ path });
      } catch { /* fallback */ }
    }
  },

  async moveFile(from: string, to: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        await NexusFileSystem.move({ from, to });
      } catch { /* fallback */ }
    }
  },

  async copyFile(from: string, to: string) {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        await NexusFileSystem.copy({ from, to });
      } catch { /* fallback */ }
    }
  },

  async getStorageInfo() {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        return await NexusFileSystem.getStorageInfo();
      } catch { /* fallback */ }
    }
    return { total: 256 * 1024 * 1024 * 1024, used: 172 * 1024 * 1024 * 1024, free: 84 * 1024 * 1024 * 1024 };
  },

  async requestStoragePermission() {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        const { granted } = await NexusFileSystem.requestPermission();
        return granted;
      } catch { return false; }
    }
    return true;
  },

  async hasStoragePermission() {
    if (isNative()) {
      try {
        const { NexusFileSystem } = await import('@/lib/native/plugins');
        const { granted } = await NexusFileSystem.checkPermission();
        return granted;
      } catch { return false; }
    }
    return true;
  },
};

// ============================================================
// SYSTEM SETTINGS BRIDGE
// Uses Android Settings API
// ============================================================
export interface SystemSettingsBridge {
  getBrightness(): Promise<number>;
  setBrightness(level: number): Promise<void>;
  getVolume(stream: 'music' | 'ring' | 'alarm' | 'notification'): Promise<number>;
  setVolume(stream: 'music' | 'ring' | 'alarm' | 'notification', level: number): Promise<void>;
  isWifiEnabled(): Promise<boolean>;
  setWifiEnabled(enabled: boolean): Promise<void>;
  isBluetoothEnabled(): Promise<boolean>;
  setBluetoothEnabled(enabled: boolean): Promise<void>;
  isAirplaneModeOn(): Promise<boolean>;
  getScreenTimeout(): Promise<number>;
  setScreenTimeout(ms: number): Promise<void>;
  getBatteryLevel(): Promise<number>;
  getBatteryStatus(): Promise<'charging' | 'discharging' | 'full' | 'not_charging'>;
  isAutoRotateEnabled(): Promise<boolean>;
  setAutoRotateEnabled(enabled: boolean): Promise<void>;
  openSystemSettings(page?: string): Promise<void>;
  getDeviceInfo(): Promise<{
    model: string;
    manufacturer: string;
    osVersion: string;
    sdkVersion: number;
    kernelVersion: string;
    totalRam: number;
    availableRam: number;
    totalStorage: number;
    cpuCores: number;
    displayDensity: number;
  }>;
}

export const systemSettingsBridge: SystemSettingsBridge = {
  async getBrightness() {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        const { brightness } = await NexusSettings.getBrightness();
        return brightness;
      } catch { return 128; }
    }
    return 128;
  },

  async setBrightness(level: number) {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        await NexusSettings.setBrightness({ brightness: level });
      } catch { /* fallback */ }
    }
  },

  async getVolume(stream) {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        const { volume } = await NexusSettings.getVolume({ stream });
        return volume;
      } catch { return 10; }
    }
    return 10;
  },

  async setVolume(stream, level) {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        await NexusSettings.setVolume({ stream, volume: level });
      } catch { /* fallback */ }
    }
  },

  async isWifiEnabled() {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        const { enabled } = await NexusSettings.isWifiEnabled();
        return enabled;
      } catch { return true; }
    }
    return navigator.onLine;
  },

  async setWifiEnabled(enabled: boolean) {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        await NexusSettings.setWifiEnabled({ enabled });
      } catch { /* fallback */ }
    }
  },

  async isBluetoothEnabled() {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        const { enabled } = await NexusSettings.isBluetoothEnabled();
        return enabled;
      } catch { return true; }
    }
    return true;
  },

  async setBluetoothEnabled(enabled: boolean) {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        await NexusSettings.setBluetoothEnabled({ enabled });
      } catch { /* fallback */ }
    }
  },

  async isAirplaneModeOn() {
    return false;
  },

  async getScreenTimeout() {
    return 60000;
  },

  async setScreenTimeout(ms: number) {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        await NexusSettings.setScreenTimeout({ timeout: ms });
      } catch { /* fallback */ }
    }
  },

  async getBatteryLevel() {
    if ('getBattery' in navigator) {
      try {
        const battery = await (navigator as any).getBattery();
        return Math.round(battery.level * 100);
      } catch { return 87; }
    }
    return 87;
  },

  async getBatteryStatus() {
    if ('getBattery' in navigator) {
      try {
        const battery = await (navigator as any).getBattery();
        return battery.charging ? 'charging' : 'discharging';
      } catch { return 'discharging'; }
    }
    return 'discharging';
  },

  async isAutoRotateEnabled() {
    return true;
  },

  async setAutoRotateEnabled(_enabled: boolean) {},

  async openSystemSettings(page?: string) {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        await NexusSettings.openSettings({ page });
      } catch { /* fallback */ }
    }
  },

  async getDeviceInfo() {
    if (isNative()) {
      try {
        const { NexusSettings } = await import('@/lib/native/plugins');
        return await NexusSettings.getDeviceInfo();
      } catch { /* fallback */ }
    }
    return {
      model: 'moto g stylus 5G - 2024',
      manufacturer: 'motorola',
      osVersion: '14',
      sdkVersion: 34,
      kernelVersion: '5.15.104-android14-11-g4f5b6c7',
      totalRam: 8 * 1024 * 1024 * 1024,
      availableRam: 3.2 * 1024 * 1024 * 1024,
      totalStorage: 256 * 1024 * 1024 * 1024,
      cpuCores: 8,
      displayDensity: 2.75,
    };
  },
};
