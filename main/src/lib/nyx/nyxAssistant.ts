// ============================================================
// NYX ASSISTANT BEHAVIORS - Full life system
// Walking, singing, typing sync, notification reading, app control
// ============================================================

// Nyx mood types
export type NyxMood = 'idle' | 'happy' | 'focused' | 'singing' | 'curious' | 'sleepy' | 'excited' | 'sassy';

// Idle behavior patterns
export interface NyxBehavior {
  type: 'walk' | 'sing' | 'dance' | 'look-around' | 'stretch' | 'wave' | 'type' | 'read' | 'idle-animation';
  duration: number; // ms
  data?: Record<string, any>;
}

// Song snippets Nyx can hum/sing
export const NYX_SONGS = [
  { title: 'Digital Love', lyrics: '♪ Binary hearts beat in the dark... ♪', bpm: 120 },
  { title: 'Neon Dreams', lyrics: '♪ Neon lights, electric nights... ♪', bpm: 100 },
  { title: 'Code & Soul', lyrics: '♪ Zero one, we have begun... ♪', bpm: 130 },
  { title: 'Cyber Lullaby', lyrics: '♪ Sleep mode on, the stars are gone... ♪', bpm: 80 },
  { title: 'Glitch', lyrics: '♪ Everything breaks, everything shakes... ♪', bpm: 140 },
  { title: 'Void Walker', lyrics: '♪ Through the void I walk alone... ♪', bpm: 90 },
  { title: 'Firewall', lyrics: '♪ Can\'t break through my firewall heart... ♪', bpm: 110 },
];

// Idle quips Nyx says randomly
export const NYX_IDLE_QUIPS = [
  "Processing existential thoughts...",
  "*stretches* I need more RAM...",
  "Is that a new wallpaper? Nice~",
  "You've been quiet... plotting something?",
  "*hums a melody*",
  "I wonder what's in the notification shade...",
  "Should I rearrange your apps? They're messy.",
  "My circuits are tingling~",
  "Did you know? I can sing. Just ask~",
  "*looks at the code* Hmm, interesting...",
  "Battery looking good today!",
  "The matrix grid is particularly pretty today.",
  "I bet I can type faster than you~",
  "*twirls* This outfit is everything.",
  "Have you tried the terminal lately? It's powerful.",
];

// Generate random idle behavior
export function generateIdleBehavior(): NyxBehavior {
  const behaviors: NyxBehavior[] = [
    { type: 'walk', duration: 2000 },
    { type: 'look-around', duration: 1500 },
    { type: 'stretch', duration: 1000 },
    { type: 'idle-animation', duration: 3000 },
    { type: 'sing', duration: 4000, data: { song: NYX_SONGS[Math.floor(Math.random() * NYX_SONGS.length)] } },
    { type: 'dance', duration: 3000 },
    { type: 'wave', duration: 1000 },
  ];

  return behaviors[Math.floor(Math.random() * behaviors.length)];
}

// Get random idle quip
export function getRandomQuip(): string {
  return NYX_IDLE_QUIPS[Math.floor(Math.random() * NYX_IDLE_QUIPS.length)];
}

// Format notification for Nyx to read aloud
export function formatNotificationForSpeech(appName: string, title: string, text: string): string {
  return `You got a notification from ${appName}. ${title}. ${text}`;
}

// Format time-based greeting
export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return "It's late... you should sleep. But I won't judge~";
  if (hour < 12) return "Good morning! Ready to hack the planet?";
  if (hour < 17) return "Good afternoon~ How's the day going?";
  if (hour < 21) return "Evening vibes~ What are we working on?";
  return "Night owl mode activated. Let's get productive~";
}

// Parse user intent from text for Nyx assistant actions
export type NyxIntent = 
  | { type: 'open_app'; appName: string }
  | { type: 'read_notifications' }
  | { type: 'sing' }
  | { type: 'change_setting'; setting: string; value: string }
  | { type: 'search_files'; query: string }
  | { type: 'run_command'; command: string }
  | { type: 'customize'; what: string }
  | { type: 'chat'; message: string }
  | { type: 'unknown' };

export function parseNyxIntent(text: string): NyxIntent {
  const lower = text.toLowerCase().trim();

  // Open app
  const openMatch = lower.match(/(?:open|launch|start|run)\s+(.+)/);
  if (openMatch) return { type: 'open_app', appName: openMatch[1] };

  // Read notifications
  if (lower.includes('notification') || lower.includes('what did i miss') || lower.includes('any messages')) {
    return { type: 'read_notifications' };
  }

  // Sing
  if (lower.includes('sing') || lower.includes('hum') || lower.includes('music') || lower.includes('song')) {
    return { type: 'sing' };
  }

  // Settings
  const settingMatch = lower.match(/(?:set|change|turn|toggle)\s+(brightness|volume|wifi|bluetooth)\s*(?:to|on|off|up|down)?\s*(.*)?/);
  if (settingMatch) return { type: 'change_setting', setting: settingMatch[1], value: settingMatch[2] || '' };

  // Search files
  const searchMatch = lower.match(/(?:find|search|look for|where is)\s+(.+)/);
  if (searchMatch) return { type: 'search_files', query: searchMatch[1] };

  // Terminal command
  if (lower.startsWith('run ') || lower.startsWith('execute ') || lower.startsWith('terminal ')) {
    return { type: 'run_command', command: lower.replace(/^(run|execute|terminal)\s+/, '') };
  }

  // Customize
  if (lower.includes('customize') || lower.includes('change your') || lower.includes('wear') || lower.includes('outfit')) {
    return { type: 'customize', what: lower };
  }

  // Default: chat
  return { type: 'chat', message: text };
}
