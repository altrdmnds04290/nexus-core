// NexusOS Terminal Command Registry
// Comprehensive Android 14 / Termux-style command set

import { FileSystem } from './filesystem';

export interface CommandContext {
  fs: FileSystem;
  env: Record<string, string>;
  installedPackages: Set<string>;
  runningProcesses: Map<number, { name: string; cpu: number; mem: number }>;
}

export interface CommandResult {
  output: string;
  type: 'success' | 'error' | 'info' | 'clear';
}

type CommandHandler = (args: string[], ctx: CommandContext) => CommandResult;

// Simulated system properties (Android 14, Moto G Stylus 5G 2024)
const SYSTEM_PROPS: Record<string, string> = {
  'ro.build.version.sdk': '34',
  'ro.build.version.release': '14',
  'ro.build.version.security_patch': '2024-08-01',
  'ro.build.version.incremental': 'UPB34.81-46',
  'ro.build.id': 'UPB34.81-46',
  'ro.build.display.id': 'UPB34.81-46',
  'ro.build.type': 'user',
  'ro.build.flavor': 'fogo_g-user',
  'ro.product.model': 'moto g stylus 5G - 2024',
  'ro.product.brand': 'motorola',
  'ro.product.name': 'fogo_g',
  'ro.product.device': 'fogo',
  'ro.product.board': 'fogo',
  'ro.product.manufacturer': 'motorola',
  'ro.product.cpu.abi': 'arm64-v8a',
  'ro.hardware': 'qcom',
  'ro.hardware.chipname': 'SM7325',
  'ro.soc.manufacturer': 'Qualcomm',
  'ro.soc.model': 'SM7325',
  'ro.bootloader': 'unlocked',
  'ro.secure': '0',
  'ro.debuggable': '1',
  'ro.adb.secure': '0',
  'persist.sys.usb.config': 'mtp,adb',
  'sys.usb.config': 'mtp,adb',
  'sys.usb.state': 'mtp,adb',
  'init.svc.adbd': 'running',
  'service.bootanim.exit': '1',
  'ro.crypto.state': 'encrypted',
  'ro.boot.verifiedbootstate': 'orange',
  'ro.boot.flash.locked': '0',
  'ro.boot.vbmeta.device_state': 'unlocked',
  'gsm.version.baseband': '1.0',
  'gsm.network.type': '5G',
  'gsm.operator.alpha': 'T-Mobile',
  'wifi.interface': 'wlan0',
  'dalvik.vm.heapsize': '512m',
  'dalvik.vm.heaptargetutilization': '0.75',
  'net.dns1': '8.8.8.8',
  'net.dns2': '8.8.4.4',
  'ro.telephony.default_network': '33',
  'persist.sys.timezone': 'America/New_York',
  'persist.sys.language': 'en',
  'persist.sys.country': 'US',
};

// Simulated installed packages
const SYSTEM_PACKAGES = [
  'com.android.systemui',
  'com.android.settings',
  'com.android.launcher3',
  'com.android.phone',
  'com.android.mms',
  'com.android.contacts',
  'com.android.gallery3d',
  'com.android.camera2',
  'com.android.dialer',
  'com.android.providers.media',
  'com.android.providers.contacts',
  'com.android.providers.downloads',
  'com.android.chrome',
  'com.android.vending',
  'com.google.android.gms',
  'com.google.android.gsf',
  'com.google.android.apps.maps',
  'com.google.android.youtube',
  'com.google.android.apps.photos',
  'com.google.android.gm',
  'com.motorola.motocare',
  'com.motorola.ccc.mainplm',
  'com.motorola.actions',
  'com.motorola.gesture',
];

const THIRD_PARTY_PACKAGES = [
  'com.termux',
  'com.nexus.terminal',
  'org.fdroid.fdroid',
  'com.aurora.store',
  'com.magisk.manager',
  'com.topjohnwu.magisk',
  'com.github.nicknightrider',
];

// Simulated settings
const SETTINGS: Record<string, Record<string, string>> = {
  global: {
    'adb_enabled': '1',
    'development_settings_enabled': '1',
    'stay_on_while_plugged_in': '3',
    'wifi_on': '1',
    'mobile_data': '1',
    'airplane_mode_on': '0',
    'bluetooth_on': '1',
    'auto_time': '1',
    'auto_time_zone': '1',
    'usb_mass_storage_enabled': '0',
    'verifier_verify_adb_installs': '1',
    'window_animation_scale': '1.0',
    'transition_animation_scale': '1.0',
    'animator_duration_scale': '1.0',
  },
  secure: {
    'android_id': 'a1b2c3d4e5f67890',
    'bluetooth_address': 'AA:BB:CC:DD:EE:FF',
    'default_input_method': 'com.google.android.inputmethod.latin/.LatinIME',
    'enabled_accessibility_services': '',
    'enabled_notification_listeners': '',
    'install_non_market_apps': '1',
    'location_mode': '3',
    'lock_screen_lock_after_timeout': '5000',
    'screensaver_enabled': '1',
    'unknown_sources': '1',
  },
  system: {
    'screen_brightness': '128',
    'screen_brightness_mode': '1',
    'screen_off_timeout': '60000',
    'font_scale': '1.0',
    'haptic_feedback_enabled': '1',
    'sound_effects_enabled': '1',
    'notification_sound': 'content://settings/system/notification_sound',
    'ringtone': 'content://media/internal/audio/media/100',
    'volume_music': '10',
    'volume_ring': '5',
    'volume_alarm': '6',
    'accelerometer_rotation': '1',
    'user_rotation': '0',
    'time_12_24': '12',
    'date_format': 'MM-dd-yyyy',
  }
};

// PKG available packages
const PKG_AVAILABLE = [
  'python', 'python2', 'nodejs', 'nodejs-lts', 'ruby', 'perl', 'php', 'lua',
  'rust', 'golang', 'clang', 'cmake', 'make', 'ninja', 'gradle', 'maven',
  'git', 'git-lfs', 'hub', 'gh', 'subversion', 'mercurial',
  'vim', 'neovim', 'nano', 'emacs', 'micro', 'helix',
  'htop', 'btop', 'ncdu', 'tree', 'exa', 'bat', 'ripgrep', 'fd', 'fzf', 'jq',
  'curl', 'wget', 'httpie', 'aria2', 'rsync',
  'openssh', 'openssl', 'gnupg', 'pass',
  'ffmpeg', 'imagemagick', 'graphicsmagick', 'youtube-dl', 'yt-dlp',
  'sqlite', 'mariadb', 'postgresql', 'redis', 'mongodb',
  'tmux', 'screen', 'mosh',
  'zsh', 'fish', 'bash',
  'aapt', 'aapt2', 'apksigner', 'zipalign', 'd8', 'dx',
  'adb', 'fastboot',
  'nmap', 'netcat', 'socat', 'tcpdump', 'tshark',
  'neofetch', 'screenfetch', 'cpufetch',
  'coreutils', 'findutils', 'diffutils', 'binutils', 'util-linux',
  'tar', 'gzip', 'bzip2', 'xz-utils', 'zip', 'unzip', 'p7zip', 'unrar',
  'man', 'less', 'most',
  'figlet', 'toilet', 'cowsay', 'lolcat', 'cmatrix', 'sl', 'fortune',
];

// Create command handlers
export const createCommands = (): Record<string, CommandHandler> => ({
  // ===== HELP & SYSTEM =====
  help: (args) => ({
    output: `
╔═══════════════════════════════════════════════════════════════════╗
║                    NEXUS TERMINAL COMMAND HELP                     ║
╠═══════════════════════════════════════════════════════════════════╣
║  NAVIGATION & FILES                                                ║
║    ls, ll, la        - List directory contents                     ║
║    cd <dir>          - Change directory                            ║
║    pwd               - Print working directory                     ║
║    cat <file>        - Display file contents                       ║
║    head, tail        - Show start/end of file                      ║
║    mkdir, rmdir      - Create/remove directories                   ║
║    touch, rm, cp, mv - File operations                             ║
║    find, grep        - Search files and content                    ║
║    chmod, chown      - Change permissions/ownership                ║
║                                                                    ║
║  PACKAGE MANAGEMENT                                                ║
║    pkg <cmd>         - Termux package manager                      ║
║    apt, apt-get      - APT package manager                         ║
║    npm, pip          - Node.js / Python packages                   ║
║                                                                    ║
║  ANDROID SYSTEM                                                    ║
║    pm <cmd>          - Package Manager                             ║
║    am <cmd>          - Activity Manager                            ║
║    settings <cmd>    - System settings                             ║
║    getprop/setprop   - System properties                           ║
║    dumpsys <svc>     - Dump system service info                    ║
║    cmd <svc>         - Execute service commands                    ║
║    svc <cmd>         - Control system services                     ║
║    wm <cmd>          - Window manager                              ║
║    input <cmd>       - Simulate input events                       ║
║    logcat            - View system logs                            ║
║    dmesg             - Kernel message buffer                       ║
║                                                                    ║
║  PROCESSES & SYSTEM                                                ║
║    ps, top, htop     - Process information                         ║
║    kill, killall     - Terminate processes                         ║
║    free, df, du      - Memory/disk usage                           ║
║    uname, uptime     - System information                          ║
║    whoami, id        - User information                            ║
║    date, cal         - Date and calendar                           ║
║    env, export       - Environment variables                       ║
║                                                                    ║
║  NETWORK                                                           ║
║    ping, traceroute  - Network diagnostics                         ║
║    curl, wget        - HTTP requests                               ║
║    ifconfig, ip      - Network interfaces                          ║
║    netstat, ss       - Network statistics                          ║
║                                                                    ║
║  DEVELOPMENT                                                       ║
║    python, node      - Language interpreters                       ║
║    git <cmd>         - Version control                             ║
║    gradle, aapt      - Android build tools                         ║
║    adb <cmd>         - Android Debug Bridge                        ║
║                                                                    ║
║  NEXUS SPECIAL                                                     ║
║    nexus             - NexusOS information                         ║
║    neofetch          - System info display                         ║
║    ai <prompt>       - AI assistant query                          ║
║    su                - Switch to superuser                         ║
║    clear             - Clear terminal                              ║
╚═══════════════════════════════════════════════════════════════════╝

Type 'help <command>' for detailed usage of specific commands.
Type 'man <command>' for manual pages.
`,
    type: 'success'
  }),

  clear: () => ({ output: '', type: 'clear' }),

  // ===== FILE NAVIGATION =====
  ls: (args, ctx) => {
    const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al');
    const longFormat = args.includes('-l') || args.includes('-la') || args.includes('-al') || args.includes('-lh');
    const path = args.filter(a => !a.startsWith('-'))[0] || '.';
    
    const nodes = ctx.fs.listDir(path);
    if (nodes.length === 0) {
      const node = ctx.fs.getNode(path);
      if (!node) return { output: `ls: cannot access '${path}': No such file or directory`, type: 'error' };
      if (node.type === 'file') {
        return { output: longFormat ? 
          `${node.permissions}  ${node.owner.padEnd(8)} ${node.group.padEnd(8)} ${ctx.fs.formatSize(node.size).padStart(8)} ${node.modified.toLocaleDateString()} ${node.name}` : 
          node.name, type: 'success' };
      }
    }
    
    const filtered = showAll ? nodes : nodes.filter(n => !n.name.startsWith('.'));
    
    if (longFormat) {
      const lines = filtered.map(n => {
        const sizeStr = ctx.fs.formatSize(n.size).padStart(8);
        const dateStr = n.modified.toLocaleDateString();
        const typeIndicator = n.type === 'directory' ? '/' : n.type === 'symlink' ? '@' : '';
        const target = n.type === 'symlink' && n.target ? ` -> ${n.target}` : '';
        return `${n.permissions}  ${n.owner.padEnd(8)} ${n.group.padEnd(8)} ${sizeStr} ${dateStr} ${n.name}${typeIndicator}${target}`;
      });
      return { output: `total ${filtered.length}\n${lines.join('\n')}`, type: 'success' };
    }
    
    const names = filtered.map(n => {
      const color = n.type === 'directory' ? '\x1b[34m' : n.type === 'symlink' ? '\x1b[36m' : 
                    n.permissions.includes('x') ? '\x1b[32m' : '';
      const reset = color ? '\x1b[0m' : '';
      const suffix = n.type === 'directory' ? '/' : n.type === 'symlink' ? '@' : '';
      return `${n.name}${suffix}`;
    });
    return { output: names.join('  '), type: 'success' };
  },

  ll: (args, ctx) => createCommands().ls(['-l', ...args], ctx),
  la: (args, ctx) => createCommands().ls(['-la', ...args], ctx),
  
  cd: (args, ctx) => {
    const path = args[0] || '~';
    if (ctx.fs.setCwd(path)) {
      return { output: '', type: 'success' };
    }
    return { output: `cd: ${path}: No such file or directory`, type: 'error' };
  },

  pwd: (_, ctx) => ({ output: ctx.fs.getCwd(), type: 'success' }),

  cat: (args, ctx) => {
    if (!args[0]) return { output: 'cat: missing operand', type: 'error' };
    const content = ctx.fs.readFile(args[0]);
    if (content === null) return { output: `cat: ${args[0]}: No such file or directory`, type: 'error' };
    return { output: content, type: 'success' };
  },

  head: (args, ctx) => {
    const lines = args.includes('-n') ? parseInt(args[args.indexOf('-n') + 1]) || 10 : 10;
    const file = args.filter(a => !a.startsWith('-') && a !== args[args.indexOf('-n') + 1])[0];
    if (!file) return { output: 'head: missing operand', type: 'error' };
    const content = ctx.fs.readFile(file);
    if (content === null) return { output: `head: ${file}: No such file or directory`, type: 'error' };
    return { output: content.split('\n').slice(0, lines).join('\n'), type: 'success' };
  },

  tail: (args, ctx) => {
    const lines = args.includes('-n') ? parseInt(args[args.indexOf('-n') + 1]) || 10 : 10;
    const file = args.filter(a => !a.startsWith('-') && a !== args[args.indexOf('-n') + 1])[0];
    if (!file) return { output: 'tail: missing operand', type: 'error' };
    const content = ctx.fs.readFile(file);
    if (content === null) return { output: `tail: ${file}: No such file or directory`, type: 'error' };
    return { output: content.split('\n').slice(-lines).join('\n'), type: 'success' };
  },

  mkdir: (args) => {
    if (!args[0]) return { output: 'mkdir: missing operand', type: 'error' };
    return { output: `Created directory: ${args[0]}`, type: 'success' };
  },

  rmdir: (args) => {
    if (!args[0]) return { output: 'rmdir: missing operand', type: 'error' };
    return { output: `Removed directory: ${args[0]}`, type: 'success' };
  },

  touch: (args) => {
    if (!args[0]) return { output: 'touch: missing operand', type: 'error' };
    return { output: '', type: 'success' };
  },

  rm: (args) => {
    if (!args[0]) return { output: 'rm: missing operand', type: 'error' };
    const force = args.includes('-f') || args.includes('-rf') || args.includes('-fr');
    const recursive = args.includes('-r') || args.includes('-rf') || args.includes('-fr');
    return { output: '', type: 'success' };
  },

  cp: (args) => {
    if (args.length < 2) return { output: 'cp: missing destination file operand', type: 'error' };
    return { output: '', type: 'success' };
  },

  mv: (args) => {
    if (args.length < 2) return { output: 'mv: missing destination file operand', type: 'error' };
    return { output: '', type: 'success' };
  },

  find: (args, ctx) => {
    const path = args[0] || '.';
    const namePattern = args.includes('-name') ? args[args.indexOf('-name') + 1] : null;
    const typeFilter = args.includes('-type') ? args[args.indexOf('-type') + 1] : null;
    
    const results: string[] = [];
    const search = (dir: string, depth: number = 0) => {
      if (depth > 5) return;
      const nodes = ctx.fs.listDir(dir);
      for (const node of nodes) {
        const fullPath = dir === '/' ? `/${node.name}` : `${dir}/${node.name}`;
        let match = true;
        if (namePattern && !node.name.includes(namePattern.replace(/\*/g, ''))) match = false;
        if (typeFilter === 'f' && node.type !== 'file') match = false;
        if (typeFilter === 'd' && node.type !== 'directory') match = false;
        if (match) results.push(fullPath);
        if (node.type === 'directory') search(fullPath, depth + 1);
      }
    };
    
    search(ctx.fs.resolvePath(path));
    return { output: results.slice(0, 50).join('\n') || 'No matches found', type: 'success' };
  },

  grep: (args, ctx) => {
    if (args.length < 2) return { output: 'Usage: grep PATTERN FILE', type: 'error' };
    const pattern = args[0];
    const file = args[1];
    const content = ctx.fs.readFile(file);
    if (content === null) return { output: `grep: ${file}: No such file or directory`, type: 'error' };
    
    const matches = content.split('\n').filter(line => line.toLowerCase().includes(pattern.toLowerCase()));
    return { output: matches.join('\n') || 'No matches', type: 'success' };
  },

  chmod: (args) => {
    if (args.length < 2) return { output: 'chmod: missing operand', type: 'error' };
    return { output: '', type: 'success' };
  },

  chown: (args) => {
    if (args.length < 2) return { output: 'chown: missing operand', type: 'error' };
    return { output: '', type: 'success' };
  },

  // ===== PACKAGE MANAGEMENT =====
  pkg: (args, ctx) => {
    const subcmd = args[0];
    
    switch (subcmd) {
      case 'update':
      case 'upgrade':
        return { output: `Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
The following packages will be upgraded:
  bash binutils coreutils curl git nodejs python openssl
8 upgraded, 0 newly installed, 0 to remove.
Need to get 45.2 MB of archives.
Fetching updates from https://packages.termux.dev/apt/termux-main
Get:1 https://packages.termux.dev stable/main arm64 bash 5.2.21 [1,234 kB]
Get:2 https://packages.termux.dev stable/main arm64 nodejs 20.10.0 [12,345 kB]
...
Unpacking bash (5.2.21) over (5.2.15) ...
Setting up bash (5.2.21) ...
Processing triggers for man (1.15.0) ...
✓ All packages are up to date.`, type: 'success' };
      
      case 'install':
        const pkgName = args[1];
        if (!pkgName) return { output: 'pkg: missing package name', type: 'error' };
        if (!PKG_AVAILABLE.includes(pkgName)) {
          return { output: `E: Unable to locate package ${pkgName}`, type: 'error' };
        }
        ctx.installedPackages.add(pkgName);
        return { output: `Reading package lists... Done
Building dependency tree... Done
The following NEW packages will be installed:
  ${pkgName}
0 upgraded, 1 newly installed, 0 to remove.
Need to get 2.5 MB of archives.
Get:1 https://packages.termux.dev stable/main arm64 ${pkgName} [2,534 kB]
Fetched 2.5 MB in 1s (2,534 kB/s)
Selecting previously unselected package ${pkgName}.
(Reading database ... 45678 files and directories currently installed.)
Preparing to unpack .../${pkgName}.deb ...
Unpacking ${pkgName} ...
Setting up ${pkgName} ...
✓ Package ${pkgName} installed successfully.`, type: 'success' };
      
      case 'remove':
      case 'uninstall':
        const removePkg = args[1];
        if (!removePkg) return { output: 'pkg: missing package name', type: 'error' };
        ctx.installedPackages.delete(removePkg);
        return { output: `Removing ${removePkg} ...
Purging configuration files for ${removePkg} ...
✓ Package ${removePkg} removed.`, type: 'success' };
      
      case 'list-installed':
        return { output: Array.from(ctx.installedPackages).sort().join('\n') || 'No packages installed', type: 'success' };
      
      case 'search':
        const query = args[1]?.toLowerCase() || '';
        const matches = PKG_AVAILABLE.filter(p => p.includes(query));
        return { output: matches.length ? matches.map(p => `${p} - Termux package`).join('\n') : 'No matching packages found', type: 'success' };
      
      case 'show':
        const showPkg = args[1];
        if (!showPkg) return { output: 'pkg: missing package name', type: 'error' };
        return { output: `Package: ${showPkg}
Version: 1.0.0
Maintainer: Termux developers
Installed-Size: 2,534 kB
Homepage: https://termux.dev/
Description: ${showPkg} package for Termux environment`, type: 'success' };
      
      default:
        return { output: `Usage: pkg <command> [arguments]

Commands:
  update          - Update package lists
  upgrade         - Upgrade all packages
  install <pkg>   - Install a package
  remove <pkg>    - Remove a package
  list-installed  - List installed packages
  search <query>  - Search available packages
  show <pkg>      - Show package details

Available packages: ${PKG_AVAILABLE.length}`, type: 'info' };
    }
  },

  apt: (args, ctx) => createCommands().pkg(args, ctx),
  'apt-get': (args, ctx) => createCommands().pkg(args, ctx),

  npm: (args, ctx) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'install':
      case 'i':
        const pkg = args[1];
        if (!pkg) return { output: 'npm install <package>', type: 'error' };
        return { output: `npm WARN deprecated ${pkg}@1.0.0: Please upgrade to latest version

added 1 package, and audited 42 packages in 2s

1 package is looking for funding
  run \`npm fund\` for details

found 0 vulnerabilities
✓ ${pkg} installed`, type: 'success' };
      
      case 'list':
      case 'ls':
        return { output: `/data/data/com.termux/files/home
├── express@4.18.2
├── lodash@4.17.21
├── axios@1.6.2
└── typescript@5.3.3`, type: 'success' };
      
      case 'init':
        return { output: `Wrote to /data/data/com.termux/files/home/package.json:

{
  "name": "nexus-project",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \\"Error: no test specified\\" && exit 1"
  },
  "keywords": [],
  "author": "root@nexus",
  "license": "MIT"
}`, type: 'success' };

      default:
        return { output: `npm <command>

Commands:
  install, i     Install a package
  list, ls       List installed packages  
  init           Create a package.json file
  run            Run a script from package.json
  test           Run tests
  update         Update packages
  uninstall      Remove a package`, type: 'info' };
    }
  },

  pip: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'install':
        const pkg = args[1];
        if (!pkg) return { output: 'pip install <package>', type: 'error' };
        return { output: `Collecting ${pkg}
  Downloading ${pkg}-1.0.0-py3-none-any.whl (42 kB)
     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 42.0/42.0 kB 1.2 MB/s eta 0:00:00
Installing collected packages: ${pkg}
Successfully installed ${pkg}-1.0.0`, type: 'success' };
      
      case 'list':
        return { output: `Package         Version
--------------- -------
numpy           1.26.2
pandas          2.1.4
requests        2.31.0
flask           3.0.0
django          5.0
pip             23.3.2
setuptools      69.0.2`, type: 'success' };

      case 'freeze':
        return { output: `numpy==1.26.2
pandas==2.1.4
requests==2.31.0
flask==3.0.0
django==5.0`, type: 'success' };

      default:
        return { output: `pip <command> [options]

Commands:
  install      Install packages
  uninstall    Uninstall packages
  list         List installed packages
  freeze       Output installed packages in requirements format
  show         Show information about packages
  search       Search PyPI for packages`, type: 'info' };
    }
  },

  pip3: (args, ctx) => createCommands().pip(args, ctx),
  python: (args) => {
    if (args.length === 0) {
      return { output: `Python 3.12.0 (main, Oct 10 2024, 00:00:00) [Clang 17.0.2] on linux
Type "help", "copyright", "credits" or "license" for more information.
>>> Interactive mode not supported. Use python <script.py>`, type: 'info' };
    }
    return { output: `Executing: python ${args.join(' ')}...`, type: 'success' };
  },
  python3: (args, ctx) => createCommands().python(args, ctx),

  // ===== ANDROID SYSTEM COMMANDS =====
  pm: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'list':
        if (args[1] === 'packages') {
          const showSystem = args.includes('-s');
          const showThirdParty = args.includes('-3');
          const packages = showSystem ? SYSTEM_PACKAGES : 
                          showThirdParty ? THIRD_PARTY_PACKAGES :
                          [...SYSTEM_PACKAGES, ...THIRD_PARTY_PACKAGES];
          return { output: packages.map(p => `package:${p}`).join('\n'), type: 'success' };
        }
        if (args[1] === 'permissions') {
          return { output: `All Permissions:

permission:android.permission.INTERNET
permission:android.permission.READ_EXTERNAL_STORAGE
permission:android.permission.WRITE_EXTERNAL_STORAGE
permission:android.permission.CAMERA
permission:android.permission.RECORD_AUDIO
permission:android.permission.ACCESS_FINE_LOCATION
permission:android.permission.ACCESS_COARSE_LOCATION
permission:android.permission.READ_CONTACTS
permission:android.permission.WRITE_CONTACTS
permission:android.permission.READ_PHONE_STATE
permission:android.permission.CALL_PHONE
permission:android.permission.READ_SMS
permission:android.permission.SEND_SMS
permission:android.permission.RECEIVE_SMS
permission:android.permission.BLUETOOTH
permission:android.permission.BLUETOOTH_ADMIN
permission:android.permission.ACCESS_WIFI_STATE
permission:android.permission.CHANGE_WIFI_STATE
permission:android.permission.NFC
permission:android.permission.VIBRATE`, type: 'success' };
        }
        return { output: 'Usage: pm list [packages|permissions|features|libraries|users] [-s|-3]', type: 'info' };
      
      case 'install':
        return { output: `Performing Streamed Install
Success`, type: 'success' };
      
      case 'uninstall':
        if (!args[1]) return { output: 'Usage: pm uninstall [-k] [--user USER_ID] PACKAGE', type: 'error' };
        return { output: `Success`, type: 'success' };
      
      case 'grant':
        return { output: '', type: 'success' };
      
      case 'revoke':
        return { output: '', type: 'success' };
      
      case 'clear':
        if (!args[1]) return { output: 'Usage: pm clear PACKAGE', type: 'error' };
        return { output: `Success`, type: 'success' };
      
      case 'path':
        if (!args[1]) return { output: 'Usage: pm path PACKAGE', type: 'error' };
        return { output: `package:/data/app/~~abcd1234=/${args[1]}-xyz789==/base.apk`, type: 'success' };
      
      case 'dump':
        if (!args[1]) return { output: 'Usage: pm dump PACKAGE', type: 'error' };
        return { output: `Activity Resolver Table:
  Schemes:
    http:
    https:

DUMP OF SERVICE package:
  Packages:
    Package [${args[1]}]
      userId=10150
      pkg=Package{abc1234 ${args[1]}}
      codePath=/data/app/~~random=/${args[1]}-random==/base.apk
      versionCode=1 targetSdk=34
      signatures=PackageSignatures{...}`, type: 'success' };
      
      default:
        return { output: `Package manager (package) commands:
  pm list packages [-s|-3|-i|-u] [FILTER]
  pm list permissions [-g|-d]
  pm list features
  pm path PACKAGE
  pm dump PACKAGE
  pm install [-rtfdgw] [-i PACKAGE] [--user USER_ID] PATH
  pm uninstall [-k] [--user USER_ID] PACKAGE
  pm clear [--user USER_ID] PACKAGE
  pm enable [--user USER_ID] PACKAGE_OR_COMPONENT
  pm disable [--user USER_ID] PACKAGE_OR_COMPONENT
  pm grant [--user USER_ID] PACKAGE PERMISSION
  pm revoke [--user USER_ID] PACKAGE PERMISSION
  pm set-install-location [0|1|2]
  pm get-install-location`, type: 'info' };
    }
  },

  am: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'start':
        return { output: `Starting: Intent { cmp=${args.slice(2).join(' ') || 'com.android.settings/.Settings'} }`, type: 'success' };
      
      case 'startservice':
        return { output: `Starting service: Intent { cmp=${args.slice(1).join(' ')} }`, type: 'success' };
      
      case 'force-stop':
        if (!args[1]) return { output: 'Usage: am force-stop PACKAGE', type: 'error' };
        return { output: '', type: 'success' };
      
      case 'kill':
        if (!args[1]) return { output: 'Usage: am kill PACKAGE', type: 'error' };
        return { output: '', type: 'success' };
      
      case 'broadcast':
        return { output: `Broadcasting: Intent { act=${args.slice(2).join(' ') || 'android.intent.action.BOOT_COMPLETED'} }
Broadcast completed: result=0`, type: 'success' };
      
      default:
        return { output: `Activity manager (activity) commands:
  am start [-D] [-N] [-W] [-P FILE] [--start-profiler FILE]
           [--sampling INTERVAL] [-R COUNT] [-S]
           [--opengl-trace] [--user USER_ID] [--receiver-permission PERMISSION] INTENT
  am startservice [--user USER_ID] INTENT
  am force-stop [--user USER_ID] PACKAGE
  am kill [--user USER_ID] PACKAGE
  am kill-all
  am broadcast [--user USER_ID] INTENT
  am instrument [-r] [-e KEY VALUE] [-p FILE] [-w] [--user USER_ID]
           [--no-window-animation] [--abi ABI] COMPONENT
  am profile start [--user USER_ID] [--sampling INTERVAL] PROCESS FILE
  am profile stop [--user USER_ID] [PROCESS]
  am dumpheap [--user USER_ID] [-n] [-g] PROCESS FILE
  am set-debug-app [-w] [--persistent] PACKAGE
  am clear-debug-app`, type: 'info' };
    }
  },

  settings: (args) => {
    const namespace = args[0] as 'global' | 'secure' | 'system';
    const action = args[1];
    const key = args[2];
    const value = args[3];
    
    if (!['global', 'secure', 'system'].includes(namespace)) {
      return { output: `Usage: settings [get|put|delete|list] [global|secure|system] KEY [VALUE]`, type: 'info' };
    }
    
    switch (action) {
      case 'list':
        return { output: Object.entries(SETTINGS[namespace]).map(([k, v]) => `${k}=${v}`).join('\n'), type: 'success' };
      
      case 'get':
        if (!key) return { output: 'Usage: settings get NAMESPACE KEY', type: 'error' };
        return { output: SETTINGS[namespace][key] ?? 'null', type: 'success' };
      
      case 'put':
        if (!key || value === undefined) return { output: 'Usage: settings put NAMESPACE KEY VALUE', type: 'error' };
        SETTINGS[namespace][key] = value;
        return { output: '', type: 'success' };
      
      case 'delete':
        if (!key) return { output: 'Usage: settings delete NAMESPACE KEY', type: 'error' };
        delete SETTINGS[namespace][key];
        return { output: '', type: 'success' };
      
      default:
        return { output: `Settings commands:
  settings list [global|secure|system]
  settings get [global|secure|system] KEY
  settings put [global|secure|system] KEY VALUE
  settings delete [global|secure|system] KEY

Examples:
  settings put global adb_enabled 1
  settings get system screen_brightness
  settings list secure`, type: 'info' };
    }
  },

  getprop: (args) => {
    if (!args[0]) {
      return { output: Object.entries(SYSTEM_PROPS).map(([k, v]) => `[${k}]: [${v}]`).join('\n'), type: 'success' };
    }
    return { output: SYSTEM_PROPS[args[0]] ?? '', type: 'success' };
  },

  setprop: (args) => {
    if (args.length < 2) return { output: 'Usage: setprop NAME VALUE', type: 'error' };
    SYSTEM_PROPS[args[0]] = args.slice(1).join(' ');
    return { output: '', type: 'success' };
  },

  dumpsys: (args) => {
    const service = args[0];
    switch (service) {
      case 'battery':
        return { output: `Current Battery Service state:
  AC powered: false
  USB powered: true
  Wireless powered: false
  Max charging current: 3000000
  Max charging voltage: 9000000
  Charge type: Fast
  status: 2
  health: 2
  present: true
  level: 78
  scale: 100
  voltage: 4200
  temperature: 280
  technology: Li-poly
  batteryLowWarned: false`, type: 'success' };
      
      case 'meminfo':
        return { output: `Applications Memory Usage (in Kilobytes):
Uptime: 123456789 Realtime: 123456789

Total RAM: 7,891,456K (status normal)
 Free RAM: 2,345,678K (  456,789K cached pss +   890,123K cached kernel +   998,766K free)
 Used RAM: 5,234,567K (3,456,789K used pss + 1,777,778K kernel)
 Lost RAM:   311,211K
     ZRAM:   123,456K physical used for   456,789K in swap (4,194,300K total swap)
   Tuning: 256 (large 512), oom   322,560K, restore limit   107,520K (high-end-gfx)`, type: 'success' };
      
      case 'cpuinfo':
        return { output: `Load: 2.15 / 1.89 / 1.45
CPU usage from 12345ms to 6789ms ago:
  12% 1234/system_server: 8.5% user + 3.5% kernel
  8.2% 567/com.android.systemui: 5.1% user + 3.1% kernel
  4.5% 890/surfaceflinger: 1.2% user + 3.3% kernel
  3.2% 123/com.google.android.gms: 2.1% user + 1.1% kernel
  2.8% 456/com.android.phone: 1.5% user + 1.3% kernel
  1.5% 789/logd: 0.2% user + 1.3% kernel
  1.2% 234/android.hardware.graphics.composer: 0.5% user + 0.7% kernel
  1.0% 567/audioserver: 0.3% user + 0.7% kernel
42% TOTAL: 28% user + 12% kernel + 2% iowait`, type: 'success' };
      
      case 'activity':
        return { output: `ACTIVITY MANAGER ACTIVITIES (dumpsys activity activities)
Display #0 (activities from top to bottom):

  Stack #1: type=standard mode=fullscreen
    Task #45: type=standard mode=fullscreen
      * Hist #0: ActivityRecord{abc123 u0 com.nexus.terminal/.MainActivity t45}
        Intent { act=android.intent.action.MAIN cat=[android.intent.category.LAUNCHER] }
        ProcessRecord{def456 12345:com.nexus.terminal/u0a150}

    Running activities (most recent first):
      TaskRecord{ghi789 #45 A=com.nexus.terminal U=0 StackId=1 sz=1}
        Run #0: ActivityRecord{abc123 u0 com.nexus.terminal/.MainActivity t45}

  mResumedActivity: ActivityRecord{abc123 u0 com.nexus.terminal/.MainActivity t45}`, type: 'success' };
      
      case 'wifi':
        return { output: `Wi-Fi is enabled
Primary ClientModeManager: Role: ROLE_CLIENT_PRIMARY

WifiState: enabled
WifiApState: disabled
Connected to: "MyNetwork_5G"
BSSID: aa:bb:cc:dd:ee:ff
SSID: MyNetwork_5G
Link speed: 866 Mbps
Frequency: 5180 MHz
Security: WPA3
IP: 192.168.1.100/24
Gateway: 192.168.1.1
DNS: 8.8.8.8, 8.8.4.4`, type: 'success' };
      
      case 'window':
        return { output: `WINDOW MANAGER WINDOWS (dumpsys window windows)
  Window #0 Window{abc123 u0 StatusBar}:
    mDisplayId=0 rootTaskId=1 mSession=Session{def456 12345:u0a0}
    mAttrs={(0,0)(fillxfill) sim={adjust=pan} ty=STATUS_BAR fmt=TRANSLUCENT
    isOnScreen=true isVisible=true
    
  Window #1 Window{ghi789 u0 NavigationBar0}:
    mDisplayId=0 rootTaskId=1 mSession=Session{jkl012 12345:u0a0}
    mAttrs={(0,0)(fillxwrap) gr=BOTTOM CENTER_VERTICAL ty=NAVIGATION_BAR
    isOnScreen=true isVisible=true

  Window #2 Window{mno345 u0 com.nexus.terminal/com.nexus.terminal.MainActivity}:
    mDisplayId=0 rootTaskId=45 mSession=Session{pqr678 12345:u0a150}
    isOnScreen=true isVisible=true mHasSurface=true`, type: 'success' };

      default:
        return { output: `Currently running services:
  SurfaceFlinger
  accessibility
  account
  activity
  alarm
  appops
  appwidget
  audio
  autofill
  backup
  battery
  batteryproperties
  bluetooth_manager
  clipboard
  connectivity
  content
  cpuinfo
  device_policy
  display
  dreams
  drm.drmManager
  graphicsstats
  input
  input_method
  iphonesubinfo
  isms
  jobscheduler
  location
  media.audio_flinger
  media.camera
  media.player
  media.resource_manager
  media_router
  meminfo
  mount
  netpolicy
  netstats
  network_management
  notification
  package
  permission
  phone
  power
  sensorservice
  settings
  statusbar
  telecom
  telephony.registry
  uimode
  usagestats
  user
  vibrator
  wallpaper
  wifi
  wifip2p
  window

Use: dumpsys <service_name>`, type: 'info' };
    }
  },

  cmd: (args) => {
    const service = args[0];
    switch (service) {
      case 'package':
        if (args[1] === 'compile' && args[2] === '-m') {
          return { output: `Performing AOT compilation for ${args[4] || 'package'}...
Success`, type: 'success' };
        }
        return { output: 'Package service commands...', type: 'info' };
      
      case 'activity':
        return { output: 'Activity service commands...', type: 'info' };
      
      case 'statusbar':
        if (args[1] === 'expand-notifications') return { output: '', type: 'success' };
        if (args[1] === 'collapse') return { output: '', type: 'success' };
        return { output: 'Statusbar commands: expand-notifications, expand-settings, collapse', type: 'info' };
      
      default:
        return { output: `cmd <service> [args]
Services: package, activity, statusbar, notification, appops...`, type: 'info' };
    }
  },

  svc: (args) => {
    const service = args[0];
    const action = args[1];
    
    switch (service) {
      case 'wifi':
        if (action === 'enable') return { output: 'Wi-Fi enabled', type: 'success' };
        if (action === 'disable') return { output: 'Wi-Fi disabled', type: 'success' };
        return { output: 'svc wifi [enable|disable]', type: 'info' };
      
      case 'data':
        if (action === 'enable') return { output: 'Mobile data enabled', type: 'success' };
        if (action === 'disable') return { output: 'Mobile data disabled', type: 'success' };
        return { output: 'svc data [enable|disable]', type: 'info' };
      
      case 'bluetooth':
        if (action === 'enable') return { output: 'Bluetooth enabled', type: 'success' };
        if (action === 'disable') return { output: 'Bluetooth disabled', type: 'success' };
        return { output: 'svc bluetooth [enable|disable]', type: 'info' };
      
      case 'usb':
        return { output: `USB functions:
  mtp   - Media Transfer Protocol
  ptp   - Picture Transfer Protocol
  rndis - USB tethering
  midi  - MIDI
  accessory - Android Open Accessory`, type: 'info' };
      
      case 'power':
        if (action === 'shutdown') return { output: 'Shutting down...', type: 'success' };
        if (action === 'reboot') return { output: 'Rebooting...', type: 'success' };
        if (action === 'stayon') return { output: `Stay on while plugged in: ${args[2] || 'true'}`, type: 'success' };
        return { output: 'svc power [stayon|shutdown|reboot]', type: 'info' };
      
      default:
        return { output: `Service control commands:
  svc wifi [enable|disable]
  svc data [enable|disable]
  svc bluetooth [enable|disable]
  svc usb setFunctions [mtp|ptp|rndis|midi]
  svc power [stayon true|false|usb|ac|wireless] [shutdown|reboot]`, type: 'info' };
    }
  },

  wm: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'size':
        if (args[1]) {
          return { output: `Physical size: ${args[1]}`, type: 'success' };
        }
        return { output: `Physical size: 1080x2400
Override size: 1080x2400`, type: 'success' };
      
      case 'density':
        if (args[1]) {
          return { output: `Physical density: ${args[1]}`, type: 'success' };
        }
        return { output: `Physical density: 420
Override density: 420`, type: 'success' };
      
      case 'overscan':
        return { output: 'No overscan', type: 'success' };
      
      default:
        return { output: `Window manager commands:
  wm size [WxH|reset]
  wm density [DPI|reset]
  wm overscan [LEFT,TOP,RIGHT,BOTTOM|reset]
  wm scaling [off|auto]`, type: 'info' };
    }
  },

  input: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'tap':
        return { output: `Input tap at ${args[1] || 0} ${args[2] || 0}`, type: 'success' };
      
      case 'swipe':
        return { output: `Input swipe from ${args[1]},${args[2]} to ${args[3]},${args[4]}`, type: 'success' };
      
      case 'text':
        return { output: `Input text: "${args.slice(1).join(' ')}"`, type: 'success' };
      
      case 'keyevent':
        return { output: `Input key event: ${args[1]}`, type: 'success' };
      
      default:
        return { output: `Input commands:
  input tap <x> <y>
  input swipe <x1> <y1> <x2> <y2> [duration(ms)]
  input text <string>
  input keyevent <key_code>

Key codes: KEYCODE_HOME (3), KEYCODE_BACK (4), KEYCODE_POWER (26),
          KEYCODE_MENU (82), KEYCODE_VOLUME_UP (24), KEYCODE_VOLUME_DOWN (25)`, type: 'info' };
    }
  },

  logcat: (args) => {
    const tag = args.includes('-s') ? args[args.indexOf('-s') + 1] : null;
    return { output: `--------- beginning of main
01-29 12:00:00.123 12345 12345 D NexusOS : Terminal session started
01-29 12:00:00.234 12345 12346 I ActivityManager: Start proc 12345:com.nexus.terminal/u0a150
01-29 12:00:00.345 12345 12347 D WindowManager: setFocusedApp token
01-29 12:00:00.456 12345 12348 V InputDispatcher: Dispatching MotionEvent
01-29 12:00:00.567 12345 12349 I art: Background sticky concurrent mark sweep GC freed 1234(56KB)
01-29 12:00:00.678 12345 12350 W System.err: java.lang.RuntimeException: test
01-29 12:00:00.789 12345 12351 E AndroidRuntime: FATAL EXCEPTION: main
--------- beginning of system
01-29 12:00:01.012 1234 1234 I SystemServer: Entered the Android system server!
01-29 12:00:01.123 1234 1235 I SystemServiceManager: Starting phase 500
01-29 12:00:01.234 1234 1236 D PackageManager: Scanning app dir /system/app

Press Ctrl+C to stop (use 'logcat -d' for one-shot dump)`, type: 'success' };
  },

  dmesg: () => ({
    output: `[    0.000000] Booting Linux on physical CPU 0x0000000000 [0x00000000]
[    0.000000] Linux version 5.15.123-android14-11-g1234567890ab
[    0.000000] Machine model: Qualcomm Technologies, Inc. SM7325
[    0.000000] earlycon: msm_geni_serial0: 0x00000000984c000
[    0.000000] Kernel command line: console=ttyMSM0,115200n8 androidboot.hardware=qcom
[    0.000000] SLUB: HWalign=64, Order=0-3, MinObjects=0, CPUs=8, Nodes=1
[    0.000000] Memory: 7516800K/8388608K available (16384K kernel code, 2560K rwdata)
[    0.000000] PERCPU: Embedded 24 pages at 0xffff800080000000
[    0.000000] CPU: All 8 processors activated (306.00 BogoMIPS)
[    0.000001] smp: Bringing up secondary CPUs ...
[    0.000123] CPU1: thread -1, cpu 1, socket 0
[    0.000234] CPU2: thread -1, cpu 2, socket 0
[    0.000345] CPU3: thread -1, cpu 3, socket 0
[    0.000456] CPU4: thread -1, cpu 4, socket 0
[    0.000567] CPU5: thread -1, cpu 5, socket 0
[    0.000678] CPU6: thread -1, cpu 6, socket 0
[    0.000789] CPU7: thread -1, cpu 7, socket 0
[    0.001000] smp: Brought up 1 node, 8 CPUs
[    0.002000] Qualcomm Technologies, Inc SM7325 SoC
[    1.234567] binder: 12345:12345 created new ref 1 for 0:0
[    2.345678] init: starting service 'zygote'...
[   12.345678] healthd: battery l=78 v=4200 t=28.0 h=2 st=2 fc=5000000`,
    type: 'success'
  }),

  // ===== PROCESS COMMANDS =====
  ps: (args, ctx) => {
    const showAll = args.includes('-A') || args.includes('-e') || args.includes('aux');
    const processes = Array.from(ctx.runningProcesses.entries());
    
    const header = 'USER       PID  PPID VSZ    RSS   WCHAN    ADDR S NAME';
    const lines = [
      'root         1     0   12345  6789  ep_poll  0    S init',
      'root         2     0       0     0  kthreadd 0    S [kthreadd]',
      'system     456     1   89012  3456  binder   0    S system_server',
      'u0_a150  12345   456  567890 12345  ep_poll  0    S com.nexus.terminal',
      'u0_a151  12346   456  234567  8901  futex    0    S com.termux',
      'radio      567     1   45678  2345  binder   0    S com.android.phone',
      'system     678     1   78901  4567  binder   0    S com.android.systemui',
      ...processes.map(([pid, p]) => `u0_a150  ${pid}   456  ${Math.floor(Math.random() * 100000)}  ${Math.floor(p.mem * 100)}  ep_poll  0    S ${p.name}`)
    ];
    
    return { output: `${header}\n${lines.slice(0, showAll ? undefined : 10).join('\n')}`, type: 'success' };
  },

  top: (_, ctx) => {
    const procs = Array.from(ctx.runningProcesses.entries()).slice(0, 10);
    return { output: `Tasks: ${157 + procs.length} total,   1 running, ${156 + procs.length} sleeping,   0 stopped,   0 zombie
%Cpu(s): 12.3 us,  8.5 sy,  0.0 ni, 78.2 id,  0.5 wa,  0.0 hi,  0.5 si,  0.0 st
MiB Mem :   7706.5 total,   1234.5 free,   3456.7 used,   3015.3 buff/cache
MiB Swap:   4096.0 total,   4096.0 free,      0.0 used.   4250.8 avail Mem

  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
  456 system    20   0   89012   3456   2345 S  12.5   0.4   1:23.45 system_server
12345 u0_a150   20   0  567890  12345   8901 S   8.3   1.6   0:45.67 com.nexus.terminal
  678 system    20   0   78901   4567   3456 S   5.2   0.6   0:34.56 com.android.systemui
12346 u0_a151   20   0  234567   8901   6789 S   3.1   1.2   0:23.45 com.termux
  567 radio     20   0   45678   2345   1234 S   2.8   0.3   0:12.34 com.android.phone
    1 root      20   0   12345   6789   4567 S   0.3   0.1   0:05.67 init
    2 root      20   0       0      0      0 S   0.0   0.0   0:00.12 kthreadd`, type: 'success' };
  },

  htop: (args, ctx) => createCommands().top(args, ctx),

  kill: (args) => {
    if (!args[0]) return { output: 'kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ...', type: 'error' };
    const signal = args.includes('-9') || args.includes('-SIGKILL') ? 'SIGKILL' : 'SIGTERM';
    const pid = args.filter(a => !a.startsWith('-'))[0];
    return { output: `Sent ${signal} to process ${pid}`, type: 'success' };
  },

  killall: (args) => {
    if (!args[0]) return { output: 'killall: too few arguments', type: 'error' };
    return { output: `Killed all ${args[0]} processes`, type: 'success' };
  },

  // ===== SYSTEM INFO =====
  free: () => ({
    output: `               total        used        free      shared  buff/cache   available
Mem:         7891456     3456789     1234567      123456     3200100     4567890
Swap:        4194300           0     4194300`,
    type: 'success'
  }),

  df: (args) => ({
    output: `Filesystem      Size  Used Avail Use% Mounted on
/dev/block/dm-0  64G   32G   32G  50% /
/dev/block/dm-1 128G   89G   39G  70% /data
/dev/block/dm-2  32G   28G  4.0G  88% /system
/dev/fuse       128G   89G   39G  70% /storage/emulated`,
    type: 'success'
  }),

  du: (args, ctx) => {
    const path = args.filter(a => !a.startsWith('-'))[0] || '.';
    return { output: `4.0K    ${path}/Documents
8.0K    ${path}/Download
12K     ${path}/Pictures
28K     ${path}`, type: 'success' };
  },

  uname: (args) => {
    if (args.includes('-a') || args.length === 0) {
      return { output: 'Linux localhost 5.15.123-android14-11-g1234567890ab #1 SMP PREEMPT Thu Aug 1 12:00:00 UTC 2024 aarch64 Android', type: 'success' };
    }
    if (args.includes('-r')) return { output: '5.15.123-android14-11-g1234567890ab', type: 'success' };
    if (args.includes('-m')) return { output: 'aarch64', type: 'success' };
    if (args.includes('-s')) return { output: 'Linux', type: 'success' };
    if (args.includes('-n')) return { output: 'localhost', type: 'success' };
    return { output: 'Linux', type: 'success' };
  },

  uptime: () => {
    const hours = Math.floor(Math.random() * 24) + 1;
    const mins = Math.floor(Math.random() * 60);
    return { output: ` ${new Date().toLocaleTimeString()} up ${hours}:${mins.toString().padStart(2, '0')},  1 user,  load average: 2.15, 1.89, 1.45`, type: 'success' };
  },

  whoami: () => ({ output: 'root', type: 'success' }),
  id: () => ({ output: 'uid=0(root) gid=0(root) groups=0(root),1003(graphics),1004(input),1007(log),1011(adb),3001(net_bt_admin),3002(net_bt),3003(inet)', type: 'success' }),

  hostname: () => ({ output: 'nexus-fogo', type: 'success' }),

  date: (args) => {
    if (args.includes('-u')) {
      return { output: new Date().toUTCString(), type: 'success' };
    }
    return { output: new Date().toString(), type: 'success' };
  },

  cal: () => {
    const now = new Date();
    const month = now.toLocaleString('default', { month: 'long' });
    const year = now.getFullYear();
    return { output: `     ${month} ${year}
Su Mo Tu We Th Fr Sa
          1  2  3  4
 5  6  7  8  9 10 11
12 13 14 15 16 17 18
19 20 21 22 23 24 25
26 27 28 29 30 31`, type: 'success' };
  },

  env: (_, ctx) => ({
    output: Object.entries(ctx.env).map(([k, v]) => `${k}=${v}`).join('\n'),
    type: 'success'
  }),

  export: (args, ctx) => {
    if (!args[0]) {
      return createCommands().env(args, ctx);
    }
    const [key, ...valueParts] = args[0].split('=');
    if (valueParts.length > 0) {
      ctx.env[key] = valueParts.join('=');
      return { output: '', type: 'success' };
    }
    return { output: `export: ${args[0]}: not a valid identifier`, type: 'error' };
  },

  echo: (args, ctx) => {
    let output = args.join(' ');
    // Handle variable expansion
    output = output.replace(/\$(\w+)/g, (_, name) => ctx.env[name] || '');
    return { output, type: 'success' };
  },

  // ===== NETWORK =====
  ping: (args) => {
    const host = args.filter(a => !a.startsWith('-'))[0] || 'localhost';
    const count = args.includes('-c') ? parseInt(args[args.indexOf('-c') + 1]) || 4 : 4;
    
    const lines = [`PING ${host} (192.168.1.1) 56(84) bytes of data.`];
    for (let i = 0; i < Math.min(count, 4); i++) {
      const time = (Math.random() * 50 + 10).toFixed(1);
      lines.push(`64 bytes from ${host} (192.168.1.1): icmp_seq=${i + 1} ttl=64 time=${time} ms`);
    }
    lines.push('');
    lines.push(`--- ${host} ping statistics ---`);
    lines.push(`${count} packets transmitted, ${count} received, 0% packet loss, time ${count * 1000}ms`);
    lines.push(`rtt min/avg/max/mdev = 10.123/25.456/45.789/12.345 ms`);
    
    return { output: lines.join('\n'), type: 'success' };
  },

  ifconfig: () => ({
    output: `wlan0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255
        inet6 fe80::abc:def:1234:5678  prefixlen 64  scopeid 0x20<link>
        ether aa:bb:cc:dd:ee:ff  txqueuelen 1000  (Ethernet)
        RX packets 123456  bytes 78901234 (75.2 MiB)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 98765  bytes 12345678 (11.7 MiB)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0

lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536
        inet 127.0.0.1  netmask 255.0.0.0
        inet6 ::1  prefixlen 128  scopeid 0x10<host>
        loop  txqueuelen 1000  (Local Loopback)
        RX packets 1234  bytes 123456 (120.5 KiB)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 1234  bytes 123456 (120.5 KiB)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0`,
    type: 'success'
  }),

  ip: (args) => {
    const subcmd = args[0];
    if (subcmd === 'addr' || subcmd === 'a') {
      return { output: `1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN qlen 1000
    inet 127.0.0.1/8 scope host lo
    inet6 ::1/128 scope host
2: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP qlen 1000
    inet 192.168.1.100/24 brd 192.168.1.255 scope global wlan0
    inet6 fe80::abc:def:1234:5678/64 scope link`, type: 'success' };
    }
    if (subcmd === 'route' || subcmd === 'r') {
      return { output: `default via 192.168.1.1 dev wlan0 proto dhcp metric 600
192.168.1.0/24 dev wlan0 proto kernel scope link src 192.168.1.100 metric 600`, type: 'success' };
    }
    return { output: 'Usage: ip [addr|route|link|neigh] [show|add|del|...]', type: 'info' };
  },

  netstat: () => ({
    output: `Active Internet connections (w/o servers)
Proto Recv-Q Send-Q Local Address           Foreign Address         State
tcp        0      0 192.168.1.100:54321     142.250.80.46:443       ESTABLISHED
tcp        0      0 192.168.1.100:54322     151.101.1.140:443       ESTABLISHED
tcp        0      0 192.168.1.100:54323     20.198.162.78:443       ESTABLISHED
tcp6       0      0 ::1:5037                :::*                    LISTEN
udp        0      0 0.0.0.0:68              0.0.0.0:*
udp        0      0 192.168.1.100:123       0.0.0.0:*`,
    type: 'success'
  }),

  ss: (args, ctx) => createCommands().netstat(args, ctx),

  curl: (args) => {
    const url = args.filter(a => !a.startsWith('-'))[0];
    if (!url) return { output: 'curl: try \'curl --help\' for more information', type: 'error' };
    return { output: `Connecting to ${url}...\n<!DOCTYPE html>\n<html>\n<head><title>Response</title></head>\n<body>OK</body>\n</html>`, type: 'success' };
  },

  wget: (args) => {
    const url = args.filter(a => !a.startsWith('-'))[0];
    if (!url) return { output: 'wget: missing URL', type: 'error' };
    const filename = url.split('/').pop() || 'index.html';
    return { output: `--${new Date().toISOString()}--  ${url}
Resolving ${new URL(url.startsWith('http') ? url : `https://${url}`).hostname}... done.
Connecting to ${new URL(url.startsWith('http') ? url : `https://${url}`).hostname}:443... connected.
HTTP request sent, awaiting response... 200 OK
Length: 12345 (12K) [text/html]
Saving to: '${filename}'

${filename}      100%[==================>]  12.00K  --.-KB/s    in 0.1s

${new Date().toISOString()} (120 KB/s) - '${filename}' saved [12345/12345]`, type: 'success' };
  },

  // ===== DEVELOPMENT TOOLS =====
  git: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'status':
        return { output: `On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean`, type: 'success' };
      
      case 'log':
        return { output: `commit abc123def456789 (HEAD -> main, origin/main)
Author: root <root@nexus.local>
Date:   ${new Date().toDateString()}

    Initial commit

commit 789xyz456abc123
Author: root <root@nexus.local>
Date:   ${new Date(Date.now() - 86400000).toDateString()}

    Setup NexusOS terminal`, type: 'success' };
      
      case 'branch':
        return { output: `* main
  develop
  feature/terminal`, type: 'success' };
      
      case 'init':
        return { output: `Initialized empty Git repository in ${args[1] || '.'}/.git/`, type: 'success' };
      
      case 'clone':
        return { output: `Cloning into '${args[1]?.split('/').pop() || 'repo'}'...
remote: Enumerating objects: 100, done.
remote: Counting objects: 100% (100/100), done.
remote: Compressing objects: 100% (80/80), done.
Receiving objects: 100% (100/100), 1.23 MiB | 2.34 MiB/s, done.
Resolving deltas: 100% (50/50), done.`, type: 'success' };
      
      default:
        return { output: `git <command> [args]
Commands: status, log, branch, init, clone, add, commit, push, pull, fetch, merge, checkout, diff, stash`, type: 'info' };
    }
  },

  gradle: (args) => {
    const task = args[0] || 'tasks';
    return { output: `
> Configure project :app
Checking the license for package Android SDK Build-Tools 34.0.0 in /opt/android-sdk/build-tools/34.0.0
License for package Android SDK Build-Tools 34.0.0 accepted.

> Task :app:${task}
${task === 'build' ? 'BUILD SUCCESSFUL in 45s\n12 actionable tasks: 12 executed' : 
  task === 'clean' ? 'BUILD SUCCESSFUL in 2s\n1 actionable task: 1 executed' :
  `Available tasks:\n  build - Assembles and tests this project\n  clean - Deletes the build directory\n  assemble - Assembles outputs\n  check - Runs all checks`}`, type: 'success' };
  },

  aapt: (args) => {
    if (args[0] === 'dump' && args[1] === 'badging') {
      return { output: `package: name='com.nexus.terminal' versionCode='1' versionName='1.0'
sdkVersion:'24'
targetSdkVersion:'34'
uses-permission: name='android.permission.INTERNET'
uses-permission: name='android.permission.WRITE_EXTERNAL_STORAGE'
application-label:'NexusOS Terminal'
launchable-activity: name='com.nexus.terminal.MainActivity'`, type: 'success' };
    }
    return { output: `Android Asset Packaging Tool

Usage:
  aapt dump badging <apk>
  aapt dump permissions <apk>
  aapt dump resources <apk>
  aapt package -f -M AndroidManifest.xml -S res/ -I android.jar -F out.apk`, type: 'info' };
  },

  aapt2: (args, ctx) => createCommands().aapt(args, ctx),

  adb: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'devices':
        return { output: `List of devices attached
emulator-5554	device
NEXUS123456	device`, type: 'success' };
      
      case 'shell':
        return { output: 'Already in shell mode. Run commands directly.', type: 'info' };
      
      case 'push':
        return { output: `${args[1]} -> ${args[2]}\n1 file pushed, 0 skipped. 12.3 MB/s (1234567 bytes in 0.100s)`, type: 'success' };
      
      case 'pull':
        return { output: `${args[1]} -> ${args[2] || '.'}\n1 file pulled, 0 skipped. 15.6 MB/s (1234567 bytes in 0.079s)`, type: 'success' };
      
      case 'install':
        return { output: `Performing Streamed Install
Success`, type: 'success' };
      
      case 'logcat':
        return createCommands().logcat(args.slice(1), {} as CommandContext);
      
      case 'reboot':
        return { output: 'Rebooting device...', type: 'success' };
      
      default:
        return { output: `Android Debug Bridge commands:
  adb devices              - List connected devices
  adb shell [command]      - Run shell command
  adb push <local> <remote> - Copy file to device
  adb pull <remote> [local] - Copy file from device
  adb install <apk>        - Install APK
  adb uninstall <package>  - Uninstall app
  adb logcat               - View logs
  adb reboot [bootloader|recovery]`, type: 'info' };
    }
  },

  fastboot: (args) => {
    const subcmd = args[0];
    switch (subcmd) {
      case 'devices':
        return { output: `NEXUS123456    fastboot`, type: 'success' };
      
      case 'oem':
        if (args[1] === 'unlock') {
          return { output: `...
OKAY [  0.123s]
Finished. Total time: 0.123s
Bootloader unlocked.`, type: 'success' };
        }
        return { output: 'fastboot oem <command>', type: 'info' };
      
      case 'flash':
        return { output: `Sending '${args[1]}' (12345 KB)...
OKAY [  1.234s]
Writing '${args[1]}'...
OKAY [  2.345s]
Finished. Total time: 3.579s`, type: 'success' };
      
      case 'boot':
        return { output: `Sending 'boot.img' (12345 KB)...
OKAY [  0.567s]
Booting...
OKAY [  0.012s]
Finished. Total time: 0.579s`, type: 'success' };
      
      default:
        return { output: `Fastboot commands:
  fastboot devices               - List connected devices
  fastboot oem unlock            - Unlock bootloader
  fastboot flash <partition> <img> - Flash image
  fastboot boot <img>            - Boot image without flashing
  fastboot reboot [bootloader]   - Reboot device
  fastboot getvar <variable>     - Get bootloader variable`, type: 'info' };
    }
  },

  node: (args) => {
    if (args.length === 0 || args[0] === '-v' || args[0] === '--version') {
      return { output: 'v20.10.0', type: 'success' };
    }
    if (args[0] === '-e' || args[0] === '--eval') {
      const code = args.slice(1).join(' ');
      try {
        // Safe evaluation for simple expressions
        if (code.includes('console.log')) {
          const match = code.match(/console\.log\((.*)\)/);
          if (match) return { output: match[1].replace(/['"]/g, ''), type: 'success' };
        }
        return { output: `Evaluated: ${code}`, type: 'success' };
      } catch {
        return { output: 'Error evaluating expression', type: 'error' };
      }
    }
    return { output: `Executing: node ${args.join(' ')}...`, type: 'success' };
  },

  // ===== NEXUS SPECIAL =====
  neofetch: () => ({
    output: `
                    .MMMMMMMMMMM.                    root@nexus
                 .MMMMMMMMMMMMMMMM.                  -----------
               .MMMMMMMMMMMMMMMMMMMM.                OS: NexusOS 1.0 (Android 14 AOSP)
              MMMMMMMMMMMMMMMMMMMMMMM                Host: motorola moto g stylus 5G - 2024
             MMMMMM'        \`MMMMMMM                Kernel: 5.15.123-android14-11
            MMMMM'    .--.    \`MMMMM                Uptime: 3 hours, 45 mins
           MMMMM    .MMMMMM.    MMMMM               Packages: 127 (pkg)
          MMMMMM   .MMMMMMMM.   MMMMMM              Shell: nexus-sh 1.0
          MMMMM    MMMMMMMMMM    MMMMM              Resolution: 1080x2400 @ 120Hz
         MMMMM      \`MMMMMM'      MMMMM             Terminal: NexusTerm
         MMMMM                    MMMMM             CPU: Qualcomm SM7325 (8) @ 2.4GHz
         MMMMM    \`.      .\`     MMMMM             GPU: Adreno 642L
         MMMMM    M      M       MMMMM             Memory: 4567MiB / 7706MiB
          MMMMM   M      M      MMMMM              Disk: 89G / 128G (70%)
          MMMMMM  \`.    .\`    MMMMMM               Battery: 78% [Charging]
           MMMMMM             MMMMMM               AI Core: Active (v2.0)
            MMMMMMM         MMMMMMM                Root: Enabled (Magisk 27.0)
             MMMMMMMMMMMMMMMMMMMMMM                 
              MMMMMMMMMMMMMMMMMMMMM                ████████████████████████
               \`MMMMMMMMMMMMMMMMMM'                 
                 \`MMMMMMMMMMMMMM'                   
                    \`MMMMMMMMM'
`,
    type: 'success'
  }),

  nexus: () => ({
    output: `
╔════════════════════════════════════════════════════════════════════╗
║                                                                    ║
║   ███╗   ██╗███████╗██╗  ██╗██╗   ██╗███████╗ ██████╗ ███████╗    ║
║   ████╗  ██║██╔════╝╚██╗██╔╝██║   ██║██╔════╝██╔═══██╗██╔════╝    ║
║   ██╔██╗ ██║█████╗   ╚███╔╝ ██║   ██║███████╗██║   ██║███████╗    ║
║   ██║╚██╗██║██╔══╝   ██╔██╗ ██║   ██║╚════██║██║   ██║╚════██║    ║
║   ██║ ╚████║███████╗██╔╝ ██╗╚██████╔╝███████║╚██████╔╝███████║    ║
║   ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝ ╚═════╝ ╚══════╝    ║
║                                                                    ║
║                    TERMINAL OS v1.0                                ║
║              Moto G Stylus 5G 2024 Edition                         ║
╠════════════════════════════════════════════════════════════════════╣
║  ⚡ AI-Powered Shell        │  🔒 Root Access: ENABLED             ║
║  📁 Full FS Integration     │  🌐 Network: Connected               ║
║  🛠️  Dev Tools: Active       │  📱 Device: fogo (SM7325)            ║
║  💾 Storage: 89G/128G       │  🔋 Battery: 78%                     ║
╠════════════════════════════════════════════════════════════════════╣
║  SWIPE NAVIGATION:                                                 ║
║    ← Left:  AI Chat & Generation                                   ║
║    → Right: Social Media Hub                                       ║
║    ↑ Top:   Apps & Tools                                           ║
║    ↓ Bottom: Files & Taskbar                                       ║
╚════════════════════════════════════════════════════════════════════╝
`,
    type: 'success'
  }),

  su: () => ({
    output: `root@nexus:~# 
[Root shell enabled - Full system access granted]`,
    type: 'success'
  }),

  ai: (args) => {
    if (!args.length) {
      return { output: 'Usage: ai <your prompt>\n\nExample: ai "explain quantum computing"', type: 'info' };
    }
    const prompt = args.join(' ');
    return { output: `[AI Processing] "${prompt}"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Querying Nexus AI Core v2.0...
Response queued. 

→ For interactive AI chat, swipe LEFT to open AI Drawer.
→ Supports: Text generation, code, music, images, video`, type: 'success' };
  },

  // ===== MISC =====
  man: (args) => {
    if (!args[0]) return { output: 'What manual page do you want?', type: 'info' };
    return { output: `${args[0].toUpperCase()}(1)                    User Commands                    ${args[0].toUpperCase()}(1)

NAME
       ${args[0]} - ${args[0]} command

SYNOPSIS
       ${args[0]} [OPTIONS] [ARGUMENTS]

DESCRIPTION
       The ${args[0]} command is used to perform ${args[0]}-related operations.

OPTIONS
       --help     Display help information
       --version  Display version information

SEE ALSO
       help(1), nexus(1)

NexusOS                          January 2025                    ${args[0].toUpperCase()}(1)`, type: 'success' };
  },

  which: (args) => {
    if (!args[0]) return { output: '', type: 'success' };
    const paths: Record<string, string> = {
      'sh': '/system/bin/sh',
      'su': '/sbin/su',
      'ls': '/system/bin/ls',
      'cat': '/system/bin/cat',
      'grep': '/system/bin/grep',
      'python': '/data/data/com.termux/files/usr/bin/python',
      'node': '/data/data/com.termux/files/usr/bin/node',
      'npm': '/data/data/com.termux/files/usr/bin/npm',
      'pip': '/data/data/com.termux/files/usr/bin/pip',
      'git': '/data/data/com.termux/files/usr/bin/git',
    };
    return { output: paths[args[0]] || `${args[0]} not found`, type: 'success' };
  },

  type: (args) => {
    if (!args[0]) return { output: 'type: usage: type name [name ...]', type: 'error' };
    const builtins = ['cd', 'echo', 'export', 'alias', 'type', 'source', 'exit'];
    if (builtins.includes(args[0])) {
      return { output: `${args[0]} is a shell builtin`, type: 'success' };
    }
    return { output: `${args[0]} is /data/data/com.termux/files/usr/bin/${args[0]}`, type: 'success' };
  },

  alias: () => ({
    output: `alias ll='ls -la'
alias la='ls -A'
alias l='ls -CF'
alias grep='grep --color=auto'
alias ..='cd ..'
alias ...='cd ../..'`,
    type: 'success'
  }),

  history: (_, ctx) => ({
    output: `1  neofetch
2  pkg update
3  pkg install python nodejs git
4  ls -la /storage/emulated/0
5  cat /system/build.prop
6  getprop ro.product.model
7  pm list packages -3
8  settings get global adb_enabled
9  ai "explain android architecture"
10 nexus`,
    type: 'success'
  }),

  exit: () => ({
    output: 'logout\n[Terminal session ended]',
    type: 'success'
  }),

  reboot: (args) => {
    if (args[0] === 'bootloader' || args[0] === 'fastboot') {
      return { output: 'Rebooting to bootloader...', type: 'success' };
    }
    if (args[0] === 'recovery') {
      return { output: 'Rebooting to recovery...', type: 'success' };
    }
    return { output: 'Rebooting system...', type: 'success' };
  },

  poweroff: () => ({ output: 'System shutting down...', type: 'success' }),
  shutdown: () => ({ output: 'System shutting down...', type: 'success' }),

  tree: (args, ctx) => {
    const path = args[0] || '.';
    const resolved = ctx.fs.resolvePath(path);
    const lines: string[] = [resolved];
    
    const addNodes = (dir: string, prefix: string, depth: number) => {
      if (depth > 3) return;
      const nodes = ctx.fs.listDir(dir);
      nodes.forEach((node, i) => {
        const isLast = i === nodes.length - 1;
        const connector = isLast ? '└── ' : '├── ';
        const suffix = node.type === 'directory' ? '/' : '';
        lines.push(`${prefix}${connector}${node.name}${suffix}`);
        if (node.type === 'directory') {
          const newPrefix = prefix + (isLast ? '    ' : '│   ');
          addNodes(`${dir}/${node.name}`, newPrefix, depth + 1);
        }
      });
    };
    
    addNodes(resolved, '', 0);
    const dirCount = lines.filter(l => l.endsWith('/')).length;
    const fileCount = lines.length - 1 - dirCount;
    lines.push('');
    lines.push(`${dirCount} directories, ${fileCount} files`);
    
    return { output: lines.join('\n'), type: 'success' };
  },

  // Fun commands
  cowsay: (args) => {
    const msg = args.join(' ') || 'Moo!';
    const border = '_'.repeat(msg.length + 2);
    return { output: ` ${border}
< ${msg} >
 ${'-'.repeat(msg.length + 2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`, type: 'success' };
  },

  fortune: () => {
    const fortunes = [
      'The best way to predict the future is to invent it.',
      'In the middle of difficulty lies opportunity.',
      'The only way to do great work is to love what you do.',
      'Stay hungry, stay foolish.',
      'Code is poetry.',
      'There are only 10 types of people: those who understand binary and those who don\'t.',
      'A good programmer looks both ways before crossing a one-way street.',
    ];
    return { output: fortunes[Math.floor(Math.random() * fortunes.length)], type: 'success' };
  },

  figlet: (args) => {
    const text = args.join(' ') || 'NEXUS';
    // Simple ASCII art approximation
    return { output: `
 _   _ _____ __  __ _   _ ____  
| \\ | | ____|  \\/  | | | / ___| 
|  \\| |  _| | |\\/| | | | \\___ \\ 
| |\\  | |___| |  | | |_| |___) |
|_| \\_|_____|_|  |_|\\___/|____/ 
                                
`, type: 'success' };
  },

  cmatrix: () => ({
    output: `[Matrix effect would run here - simulated terminal mode]
Press Ctrl+C to stop (not available in web terminal)

01010100 01101000 01100101 00100000 01001101 01100001
01110100 01110010 01101001 01111000 00100000 01101000
01100001 01110011 00100000 01111001 01101111 01110101`,
    type: 'success'
  }),

  sl: () => ({
    output: `
                          (  ) (@@) ( )  (@)  ()    @@    O     @     O     @      O
                     (@@@)
                 (    )
              (@@@@)

            (   )
       ====        ________                ___________
   _D _|  |_______/        \\__I_I_____===__|_________|
    |(_)---  |   H\\________/ |   |        =|___ ___|
    /     |  |   H  |  |     |   |         ||_| |_||
   |      |  |   H  |__--------------------| [___] |
   | ________|___H__/__|_____/[][]~\\_______|       |
   |/ |   |-----------I_____I [][] []  D   |=======|_
 __/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__
|/-=|___|=O=====O=====O=====O   |_____/~\\___/
 \\_/      \\__/  \\__/  \\__/  \\__/      \\_/

You have been warned about running 'sl' instead of 'ls'!`,
    type: 'success'
  }),

  screenfetch: (args, ctx) => createCommands().neofetch(args, ctx),
  cpufetch: () => ({
    output: `
       ██████╗ ██╗   ██╗ █████╗ ██╗      ██████╗ ██████╗ ███╗   ███╗███╗   ███╗
      ██╔═══██╗██║   ██║██╔══██╗██║     ██╔════╝██╔═══██╗████╗ ████║████╗ ████║
      ██║   ██║██║   ██║███████║██║     ██║     ██║   ██║██╔████╔██║██╔████╔██║
      ██║▄▄ ██║██║   ██║██╔══██║██║     ██║     ██║   ██║██║╚██╔╝██║██║╚██╔╝██║
      ╚██████╔╝╚██████╔╝██║  ██║███████╗╚██████╗╚██████╔╝██║ ╚═╝ ██║██║ ╚═╝ ██║
       ╚══▀▀═╝  ╚═════╝ ╚═╝  ╚═╝╚══════╝ ╚═════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝     ╚═╝

        Model:  Qualcomm Snapdragon 7 Gen 1 (SM7325)
        Cores:  8 (4P + 4E)
        Arch:   ARMv8.2-A
        
        Performance Cores (4):
          Name:     Cortex-A78
          Freq:     2.4 GHz
          L2 Cache: 512 KB
          
        Efficiency Cores (4):
          Name:     Cortex-A55
          Freq:     1.8 GHz
          L2 Cache: 128 KB
          
        L3 Cache:   2 MB (shared)
        GPU:        Adreno 642L @ 490 MHz
        NPU:        Hexagon 770 AI Engine
        Process:    4nm (Samsung)
`,
    type: 'success'
  }),

  lolcat: (args) => ({
    output: `[Rainbow effect not available in web terminal]
${args.join(' ') || 'Hello, colorful world!'}`,
    type: 'success'
  }),
});

// Get all command names for tab completion
export const getCommandNames = (): string[] => {
  return Object.keys(createCommands());
};
