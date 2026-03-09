# NexusOS - Complete Code Structure & Architecture

> **Auto-generated documentation** - Every file, structure, and architecture decision.
> Last updated: ${new Date().toISOString().split('T')[0]}

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Directory Structure](#directory-structure)
4. [Core Architecture](#core-architecture)
5. [File Reference](#file-reference)
6. [Native Bridge Layer](#native-bridge-layer)
7. [AI Integration](#ai-integration)
8. [Nyx Avatar System](#nyx-avatar-system)
9. [Terminal Emulator](#terminal-emulator)
10. [Self-Upgrade System](#self-upgrade-system)
11. [Capacitor Configuration](#capacitor-configuration)
12. [Build & Deploy](#build--deploy)

---

## Project Overview

NexusOS is a cyberpunk-themed Android launcher/OS built as a PWA + Capacitor hybrid.
It runs as the default home launcher on a **Motorola G5 Stylus 5G 2024 (SM7325)** running **Android 14**.

Key features:
- Full terminal emulator with 100+ commands (Android/Termux-compatible)
- **Nyx** - AI-powered gothic avatar assistant with voice, customization, life behaviors
- Swipe-based drawer navigation (AI, Social, Apps, Files)
- Native Android bridges via Capacitor (notifications, app launcher, file system, settings)
- Dual AI backend: Puter.js (free cloud) + Ollama (local, localhost:11434)
- Self-upgrade sandbox: AI generates code → reviews → applies live

---

## Technology Stack

| Layer | Tech |
|-------|------|
| Frontend Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS + Custom cyberpunk design system |
| Animation | Framer Motion |
| UI Components | shadcn/ui (Radix primitives) |
| Native Bridge | Capacitor |
| AI (Cloud) | Puter.js (free, no API key) |
| AI (Local) | Ollama (localhost:11434) |
| Voice | Web Speech API (offline) |
| Search/NLP | Fuse.js (fuzzy matching) |

---

## Directory Structure

\`\`\`
nexus-os/
├── capacitor.config.ts          # Capacitor config for native Android
├── index.html                   # Entry HTML with Puter.js CDN
├── vite.config.ts               # Vite build configuration
├── tailwind.config.ts           # Tailwind + cyberpunk design tokens
├── FULLCODE.md                  # THIS FILE - complete documentation
│
├── public/
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
│
├── src/
│   ├── main.tsx                 # App entry point
│   ├── App.tsx                  # Router setup
│   ├── App.css                  # (minimal, most styles in index.css)
│   ├── index.css                # DESIGN SYSTEM - all CSS variables & utilities
│   ├── vite-env.d.ts            # Vite type declarations
│   │
│   ├── assets/
│   │   └── nyx/                 # Nyx portrait images
│   │       ├── reference-1.webp   # neutral/curious/focused
│   │       ├── reference-2.webp   # smirk/confident
│   │       ├── reference-3.webp   # smile/happy/excited/loving
│   │       ├── reference-4.png    # wink/mischievous/flirty
│   │       └── reference-5.webp   # speaking
│   │
│   ├── pages/
│   │   ├── Index.tsx            # Main page - wraps AvatarProvider > NexusOS
│   │   └── NotFound.tsx         # 404 page
│   │
│   ├── components/
│   │   ├── NexusOS.tsx          # Main OS layout (drawers, terminal, taskbar)
│   │   ├── Terminal.tsx         # Full terminal emulator component
│   │   ├── Taskbar.tsx          # Bottom taskbar (RAM, CPU, clock, pinned apps)
│   │   ├── NavLink.tsx          # Navigation link component
│   │   │
│   │   ├── avatar/
│   │   │   ├── AvatarProvider.tsx  # Context: typing state, messages, dropped images
│   │   │   ├── DroppedImage.tsx    # Draggable image component
│   │   │   └── GothAvatar.tsx      # (legacy, replaced by NyxAvatar)
│   │   │
│   │   ├── nyx/                  # NYX AVATAR SYSTEM
│   │   │   ├── NyxProvider.tsx      # Context: appearance, voice, settings state
│   │   │   ├── NyxAvatar.tsx        # Main avatar component (portrait, menu, behaviors)
│   │   │   ├── NyxSettingsPanel.tsx  # Customization panel (presets, hair, face, outfit)
│   │   │   ├── NyxVoiceButton.tsx   # Voice control floating button
│   │   │   └── NyxAssistantBehaviors.tsx  # Hook: idle behaviors, singing, typing sync
│   │   │
│   │   ├── drawers/              # SWIPE DRAWERS
│   │   │   ├── AIDrawer.tsx         # Left: AI chat (Puter.js + Ollama)
│   │   │   ├── SocialDrawer.tsx     # Right: Social hub
│   │   │   ├── AppsDrawer.tsx       # Top: App launcher (native bridge)
│   │   │   └── FilesDrawer.tsx      # Bottom: File manager
│   │   │
│   │   ├── sandbox/              # SELF-UPGRADE SYSTEM
│   │   │   └── UpgradeSandbox.tsx   # Code gen → review → apply
│   │   │
│   │   └── ui/                   # shadcn/ui components (40+ components)
│   │       ├── button.tsx, card.tsx, dialog.tsx, drawer.tsx, ...
│   │       └── (full shadcn library)
│   │
│   ├── lib/
│   │   ├── utils.ts             # Utility functions (cn, etc.)
│   │   │
│   │   ├── ai/                   # AI SERVICE LAYER
│   │   │   └── aiService.ts        # Unified AI: Puter.js + Ollama + config
│   │   │
│   │   ├── native/               # NATIVE ANDROID BRIDGES
│   │   │   ├── bridge.ts           # Bridge interfaces + implementations
│   │   │   └── plugins.ts          # Capacitor plugin registrations
│   │   │
│   │   ├── nyx/                  # NYX ENGINE
│   │   │   ├── customization.ts    # 100+ appearance options, presets, search index
│   │   │   ├── voiceParser.ts      # Fuzzy NLP command parsing (Fuse.js)
│   │   │   ├── voiceService.ts     # Web Speech API wrapper
│   │   │   └── nyxAssistant.ts     # Behaviors, songs, quips, intent parsing
│   │   │
│   │   └── terminal/             # TERMINAL ENGINE
│   │       ├── commands.ts         # 100+ command handlers
│   │       └── filesystem.ts       # Virtual Android 14 filesystem
│   │
│   ├── hooks/
│   │   ├── use-mobile.tsx        # Mobile detection hook
│   │   └── use-toast.ts          # Toast notification hook
│   │
│   └── test/
│       ├── setup.ts              # Test setup
│       └── example.test.ts       # Example test
\`\`\`

---

## Core Architecture

### Data Flow

\`\`\`
User Input → NexusOS → Drawer/Terminal/Avatar
                ↓
         AvatarProvider (context)
                ↓
           NyxProvider (appearance, voice)
                ↓
        NyxAvatar (portrait, behaviors, menu)
                ↓
     NyxAssistantBehaviors (idle loop, singing, typing sync)
                ↓
        Native Bridges (notifications, apps, files, settings)
                ↓
     AI Service (Puter.js ↔ Ollama fallback)
\`\`\`

### State Management

- **React Context**: AvatarProvider → NyxProvider (nested)
- **localStorage**: Appearance persistence, AI config, upgrade history
- **Native Capacitor**: Real device state (when compiled as APK)

---

## Native Bridge Layer

### File: \`src/lib/native/bridge.ts\`

Four bridge interfaces with graceful browser fallbacks:

1. **NotificationBridge** - Read/dismiss system notifications
2. **AppLauncherBridge** - List/launch apps, set as default launcher
3. **FileSystemBridge** - Real /sdcard access, read/write/delete
4. **SystemSettingsBridge** - Brightness, volume, WiFi, Bluetooth, device info

### File: \`src/lib/native/plugins.ts\`

Capacitor plugin registrations that map to Kotlin classes:
- \`NexusNotifications\` → \`NexusNotificationsPlugin.kt\`
- \`NexusAppLauncher\` → \`NexusAppLauncherPlugin.kt\`
- \`NexusFileSystem\` → \`NexusFileSystemPlugin.kt\`
- \`NexusSettings\` → \`NexusSettingsPlugin.kt\`

### Building Native Plugins

After \`npx cap add android\`, create Kotlin plugins in:
\`\`\`
android/app/src/main/java/com/nexus/plugins/
├── NexusNotificationsPlugin.kt
├── NexusAppLauncherPlugin.kt
├── NexusFileSystemPlugin.kt
└── NexusSettingsPlugin.kt
\`\`\`

Each plugin extends \`Plugin\` and uses \`@CapacitorPlugin\` annotation.

---

## AI Integration

### Puter.js (Cloud - Free)
- Loaded via CDN: \`<script src="https://js.puter.com/v2/"></script>\`
- No API key, no login, no rate limits
- Access GPT-4o-mini, DALL-E, and more
- "User-Pays" model — users cover their own AI costs

### Ollama (Local)
- Connects to \`http://localhost:11434\`
- Supports streaming chat
- Auto-detects available models
- Full privacy — everything stays on device

### Fallback System
Primary provider fails → auto-fallback to secondary.
Config stored in localStorage under \`nexus-ai-config\`.

---

## Nyx Avatar System

### Customization (\`customization.ts\`)
- 19 hair colors, 23 styles, 18 streak colors
- 24 eye colors, 17 makeup styles
- 19 lip colors, 7 styles, 12 skin tones
- 29 tops, 24 bottoms, 27 accessories
- 11 tattoo styles with opacity slider
- 18 poses, 20 expressions
- 8 presets (Cyber Punk, Gothic Queen, etc.)

### Voice (\`voiceService.ts\` + \`voiceParser.ts\`)
- Web Speech API for STT/TTS
- Fuse.js fuzzy matching for natural commands
- Wake word: "Hey Nyx" or just "Nyx"
- 35+ command aliases for natural language

### Behaviors (\`nyxAssistant.ts\`)
- 7 idle behaviors (walk, sing, dance, wave, stretch, look-around, type)
- 7 songs with lyrics and BPM
- 15+ random quips
- Intent parser for assistant commands (open app, read notifications, etc.)
- Time-based greetings

---

## Terminal Emulator

### Commands (\`commands.ts\` - 1850 lines)
100+ commands organized by category:
- **Navigation**: ls, cd, pwd, cat, head, tail, find, grep
- **Package Mgmt**: pkg, apt, npm, pip
- **Android**: pm, am, settings, getprop, dumpsys, wm, input, logcat
- **Processes**: ps, top, htop, kill, free, df
- **Network**: ping, curl, wget, ifconfig, netstat
- **Development**: git, python, node, gradle, adb
- **NexusOS Special**: nexus, neofetch, ai, su

### Virtual Filesystem (\`filesystem.ts\` - 986 lines)
Complete Android 14 hierarchy:
- /data/data/com.termux/files/ (Termux home)
- /system/ (build.prop, framework, etc.)
- /vendor/ (firmware, hardware)
- /storage/emulated/0/ (user files, DCIM, Documents)
- /proc/ (cpuinfo, meminfo, version)
- /dev/, /sbin/, /tmp/

---

## Self-Upgrade System

### UpgradeSandbox (\`sandbox/UpgradeSandbox.tsx\`)
1. User describes upgrade in natural language
2. AI generates code (via aiService)
3. AI reviews the generated code for bugs/security
4. User can preview the output
5. "APPLY LIVE" writes to localStorage upgrade registry
6. Applied upgrades persist across sessions

---

## Capacitor Configuration

### \`capacitor.config.ts\`
- App ID: \`app.lovable.4d6fc6181ce247e98e4c0cb401a9c831\`
- Web Dir: \`dist\`
- Hot-reload via Lovable sandbox URL
- Android-specific: mixed content, web debugging enabled

### Building for Device
\`\`\`bash
# 1. Export to GitHub, clone locally
git clone <your-repo>
cd nexus-os

# 2. Install deps
npm install

# 3. Add Android platform
npx cap add android

# 4. Build web assets
npm run build

# 5. Sync to native
npx cap sync

# 6. Open in Android Studio
npx cap open android

# 7. Build APK / run on device
npx cap run android
\`\`\`

### Setting as Default Launcher
In \`AndroidManifest.xml\`, add to the main activity:
\`\`\`xml
<intent-filter>
    <action android:name="android.intent.action.MAIN" />
    <category android:name="android.intent.category.HOME" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.LAUNCHER" />
</intent-filter>
\`\`\`

---

## Design System

### CSS Variables (\`index.css\`)
All colors defined as HSL in \`:root\`:
- \`--background\`: Deep space black (220 20% 4%)
- \`--primary\`: Matrix green (160 100% 50%)
- \`--secondary\`: Cyan accent (185 100% 45%)
- \`--accent\`: Electric purple (280 100% 60%)
- \`--terminal-green/cyan/amber/pink\`: Terminal palette
- Custom glow effects, gradients, and shadow tokens

### Fonts
- **JetBrains Mono** - Terminal/body text
- **Orbitron** - Display/headings (\`.font-display\`)

### Utilities
- \`.glass\` / \`.glass-dark\` - Glassmorphism
- \`.text-glow\` / \`.text-glow-cyan\` / \`.text-glow-amber\` - Neon text
- \`.box-glow\` / \`.box-glow-cyan\` - Neon borders
- \`.matrix-grid\` - Background grid
- \`.scanline\` - CRT scanline effect

---

## Key Dependencies

| Package | Purpose |
|---------|---------|
| @capacitor/core | Native bridge |
| @capacitor/cli | Capacitor CLI |
| framer-motion | Animations |
| fuse.js | Fuzzy search for voice commands |
| lucide-react | Icons |
| react-router-dom | Routing |
| @tanstack/react-query | Data fetching |
| sonner | Toast notifications |

---

*This document is your complete reference for understanding and modifying NexusOS. Every file, interface, and architectural decision is documented above.*
