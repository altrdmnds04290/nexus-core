// ============================================================
// CAPACITOR PLUGIN DEFINITIONS
// These map to Kotlin/Java native plugins you compile on-device
// ============================================================
// After `npx cap sync`, create matching plugins in:
//   android/app/src/main/java/com/nexus/plugins/
// ============================================================

import { registerPlugin } from '@capacitor/core';

// ============================================================
// NOTIFICATION LISTENER PLUGIN
// Kotlin: NexusNotificationsPlugin.kt
// Requires: NotificationListenerService permission
// ============================================================
export interface NexusNotificationsPlugin {
  getActive(): Promise<any>;
  dismiss(options: { id: string }): Promise<void>;
  dismissAll(): Promise<void>;
  checkPermission(): Promise<{ granted: boolean }>;
  requestPermission(): Promise<void>;
}

export const NexusNotifications = registerPlugin<NexusNotificationsPlugin>('NexusNotifications');

// ============================================================
// APP LAUNCHER PLUGIN
// Kotlin: NexusAppLauncherPlugin.kt
// Requires: QUERY_ALL_PACKAGES permission
// ============================================================
export interface NexusAppLauncherPlugin {
  getInstalledApps(): Promise<any>;
  launch(options: { packageName: string }): Promise<void>;
  setAsDefaultLauncher(): Promise<void>;
  isDefaultLauncher(): Promise<{ isDefault: boolean }>;
  uninstall(options: { packageName: string }): Promise<void>;
  openSettings(options: { packageName: string }): Promise<void>;
}

export const NexusAppLauncher = registerPlugin<NexusAppLauncherPlugin>('NexusAppLauncher');

// ============================================================
// FILE SYSTEM PLUGIN
// Kotlin: NexusFileSystemPlugin.kt
// Requires: READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE,
//           MANAGE_EXTERNAL_STORAGE (Android 11+)
// ============================================================
export interface NexusFileSystemPlugin {
  listDir(options: { path: string }): Promise<any>;
  readFile(options: { path: string }): Promise<{ content: string }>;
  readFileBinary(options: { path: string }): Promise<{ data: ArrayBuffer }>;
  writeFile(options: { path: string; content: string }): Promise<void>;
  deleteFile(options: { path: string }): Promise<void>;
  createDir(options: { path: string }): Promise<void>;
  move(options: { from: string; to: string }): Promise<void>;
  copy(options: { from: string; to: string }): Promise<void>;
  getStorageInfo(): Promise<{ total: number; used: number; free: number }>;
  requestPermission(): Promise<{ granted: boolean }>;
  checkPermission(): Promise<{ granted: boolean }>;
}

export const NexusFileSystem = registerPlugin<NexusFileSystemPlugin>('NexusFileSystem');

// ============================================================
// SYSTEM SETTINGS PLUGIN
// Kotlin: NexusSettingsPlugin.kt
// Requires: WRITE_SETTINGS, WRITE_SECURE_SETTINGS (root)
// ============================================================
export interface NexusSettingsPlugin {
  getBrightness(): Promise<{ brightness: number }>;
  setBrightness(options: { brightness: number }): Promise<void>;
  getVolume(options: { stream: string }): Promise<{ volume: number }>;
  setVolume(options: { stream: string; volume: number }): Promise<void>;
  isWifiEnabled(): Promise<{ enabled: boolean }>;
  setWifiEnabled(options: { enabled: boolean }): Promise<void>;
  isBluetoothEnabled(): Promise<{ enabled: boolean }>;
  setBluetoothEnabled(options: { enabled: boolean }): Promise<void>;
  setScreenTimeout(options: { timeout: number }): Promise<void>;
  openSettings(options: { page?: string }): Promise<void>;
  getDeviceInfo(): Promise<any>;
}

export const NexusSettings = registerPlugin<NexusSettingsPlugin>('NexusSettings');
