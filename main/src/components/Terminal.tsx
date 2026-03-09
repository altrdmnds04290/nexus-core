import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileSystem } from '@/lib/terminal/filesystem';
import { createCommands, getCommandNames, CommandContext, CommandResult } from '@/lib/terminal/commands';
import { useAvatar } from './avatar/AvatarProvider';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'system' | 'info';
  content: string;
  timestamp: Date;
}

export const Terminal = () => {
  // Avatar integration for typing sync
  const { setIsTyping } = useAvatar();
  
  // Initialize terminal state
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', content: '╔══════════════════════════════════════════════════════════════════╗', timestamp: new Date() },
    { type: 'system', content: '║   NEXUS TERMINAL v1.0 - Android 14 AOSP | Moto G Stylus 2024    ║', timestamp: new Date() },
    { type: 'system', content: '║   Full pkg/npm/pip/adb/pm/am/settings support - Type "help"     ║', timestamp: new Date() },
    { type: 'system', content: '╚══════════════════════════════════════════════════════════════════╝', timestamp: new Date() },
    { type: 'output', content: '', timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize command context
  const context = useMemo<CommandContext>(() => ({
    fs: new FileSystem(),
    env: {
      HOME: '/data/data/com.termux/files/home',
      PATH: '/data/data/com.termux/files/usr/bin:/system/bin:/sbin',
      SHELL: '/data/data/com.termux/files/usr/bin/bash',
      TERM: 'xterm-256color',
      USER: 'root',
      HOSTNAME: 'nexus-fogo',
      ANDROID_ROOT: '/system',
      ANDROID_DATA: '/data',
      EXTERNAL_STORAGE: '/sdcard',
      PREFIX: '/data/data/com.termux/files/usr',
      TMPDIR: '/data/data/com.termux/files/usr/tmp',
      LANG: 'en_US.UTF-8',
      PWD: '/storage/emulated/0',
      PS1: 'root@nexus:\\w\\$ ',
    },
    installedPackages: new Set(['bash', 'coreutils', 'git', 'python', 'nodejs', 'vim', 'curl', 'wget', 'openssh']),
    runningProcesses: new Map([
      [1, { name: 'init', cpu: 0.1, mem: 0.5 }],
      [456, { name: 'system_server', cpu: 12.5, mem: 3.4 }],
      [12345, { name: 'com.nexus.terminal', cpu: 8.3, mem: 1.6 }],
    ]),
  }), []);

  const commands = useMemo(() => createCommands(), []);
  const commandNames = useMemo(() => getCommandNames(), []);

  // Auto-scroll to bottom
  useEffect(() => {
    containerRef.current?.scrollTo(0, containerRef.current.scrollHeight);
  }, [lines]);

  // Tab completion
  const updateSuggestions = useCallback((value: string) => {
    if (!value.trim()) {
      setSuggestions([]);
      setSelectedSuggestion(-1);
      return;
    }

    const parts = value.split(' ');
    const lastPart = parts[parts.length - 1];
    
    if (parts.length === 1) {
      // Command completion
      const matches = commandNames.filter(cmd => 
        cmd.toLowerCase().startsWith(lastPart.toLowerCase())
      ).slice(0, 8);
      setSuggestions(matches);
    } else {
      // Path completion for certain commands
      const pathCommands = ['cd', 'ls', 'cat', 'head', 'tail', 'cp', 'mv', 'rm', 'mkdir', 'touch'];
      if (pathCommands.includes(parts[0].toLowerCase())) {
        const basePath = lastPart.includes('/') 
          ? lastPart.substring(0, lastPart.lastIndexOf('/') + 1) 
          : '';
        const searchPart = lastPart.includes('/') 
          ? lastPart.substring(lastPart.lastIndexOf('/') + 1) 
          : lastPart;
        
        const nodes = context.fs.listDir(basePath || '.');
        const matches = nodes
          .filter(n => n.name.toLowerCase().startsWith(searchPart.toLowerCase()))
          .map(n => `${basePath}${n.name}${n.type === 'directory' ? '/' : ''}`)
          .slice(0, 8);
        setSuggestions(matches);
      } else {
        setSuggestions([]);
      }
    }
    setSelectedSuggestion(-1);
  }, [commandNames, context.fs]);

  // Execute command
  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    // Parse command and arguments
    const parts = trimmed.match(/(?:[^\s"]+|"[^"]*")+/g) || [];
    const command = parts[0]?.toLowerCase();
    const args = parts.slice(1).map(arg => arg.replace(/^"|"$/g, ''));

    // Add to history
    setHistory(prev => {
      const newHistory = [...prev, trimmed];
      return newHistory.slice(-100); // Keep last 100 commands
    });
    setHistoryIndex(-1);

    const inputLine: TerminalLine = { 
      type: 'input', 
      content: `root@nexus:${context.fs.getCwd().replace('/storage/emulated/0', '~')}$ ${trimmed}`, 
      timestamp: new Date() 
    };

    // Find and execute handler
    const handler = commands[command];
    
    if (handler) {
      const result: CommandResult = handler(args, context);
      
      if (result.type === 'clear') {
        setLines([]);
      } else {
        const outputLine: TerminalLine = { 
          type: result.type === 'error' ? 'error' : result.type === 'info' ? 'info' : 'output', 
          content: result.output, 
          timestamp: new Date() 
        };
        setLines(prev => [...prev, inputLine, outputLine]);
      }
    } else {
      // Check for piped commands or special syntax
      if (trimmed.includes('|') || trimmed.includes('>') || trimmed.includes('&&')) {
        const errorLine: TerminalLine = { 
          type: 'info', 
          content: `[Pipe/redirect operators simulated - executing first command only]`, 
          timestamp: new Date() 
        };
        const firstCmd = trimmed.split(/[|>&]/).map(s => s.trim())[0];
        setLines(prev => [...prev, inputLine, errorLine]);
        // Execute first part
        setTimeout(() => executeCommand(firstCmd), 100);
        return;
      }

      const errorLine: TerminalLine = { 
        type: 'error', 
        content: `nexus-sh: command not found: ${command}\nType 'help' for available commands or 'pkg search ${command}' to find packages`, 
        timestamp: new Date() 
      };
      setLines(prev => [...prev, inputLine, errorLine]);
    }

    setInput('');
    setSuggestions([]);
  }, [commands, context]);

  // Handle keyboard events
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (selectedSuggestion >= 0 && suggestions[selectedSuggestion]) {
        // Apply suggestion
        const parts = input.split(' ');
        parts[parts.length - 1] = suggestions[selectedSuggestion];
        setInput(parts.join(' '));
        setSuggestions([]);
        setSelectedSuggestion(-1);
      } else {
        executeCommand(input);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length > 0) {
        const nextIndex = selectedSuggestion < suggestions.length - 1 ? selectedSuggestion + 1 : 0;
        setSelectedSuggestion(nextIndex);
        
        // Apply the suggestion
        const parts = input.split(' ');
        parts[parts.length - 1] = suggestions[nextIndex];
        setInput(parts.join(' '));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setSelectedSuggestion(prev => prev > 0 ? prev - 1 : suggestions.length - 1);
      } else if (history.length > 0) {
        const newIndex = historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setSelectedSuggestion(prev => prev < suggestions.length - 1 ? prev + 1 : 0);
      } else if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Escape') {
      setSuggestions([]);
      setSelectedSuggestion(-1);
    } else if (e.ctrlKey) {
      if (e.key === 'c') {
        setLines(prev => [...prev, { 
          type: 'input', 
          content: `root@nexus:${context.fs.getCwd().replace('/storage/emulated/0', '~')}$ ${input}^C`, 
          timestamp: new Date() 
        }]);
        setInput('');
      } else if (e.key === 'l') {
        e.preventDefault();
        setLines([]);
      } else if (e.key === 'u') {
        e.preventDefault();
        setInput('');
      }
    }
  }, [input, history, historyIndex, suggestions, selectedSuggestion, executeCommand, context.fs]);

  // Handle input change with avatar typing sync
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);
    updateSuggestions(value);
    
    // Sync typing state with avatar
    setIsTyping(value.length > 0);
  }, [updateSuggestions, setIsTyping]);

  // Get display prompt
  const getPrompt = useCallback(() => {
    const cwd = context.fs.getCwd().replace('/storage/emulated/0', '~');
    return `root@nexus:${cwd}$ `;
  }, [context.fs]);

  return (
    <div 
      className="h-full flex flex-col glass-dark rounded-lg overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-primary/20 bg-card/50">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full bg-terminal-amber/80" />
          <div className="w-3 h-3 rounded-full bg-primary/80" />
        </div>
        <span className="text-xs text-muted-foreground font-display ml-2">NEXUS TERMINAL</span>
        <span className="text-xs text-primary/50 ml-auto font-mono">{context.fs.getCwd()}</span>
      </div>

      {/* Terminal content */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 matrix-grid scanline font-mono"
      >
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.05 }}
            className={`whitespace-pre-wrap text-sm leading-relaxed ${
              line.type === 'input' ? 'text-terminal-cyan' :
              line.type === 'error' ? 'text-destructive' :
              line.type === 'system' ? 'text-primary text-glow' :
              line.type === 'info' ? 'text-terminal-amber' :
              'text-foreground'
            }`}
          >
            {line.content}
          </motion.div>
        ))}

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2 my-1 pl-4">
            {suggestions.map((suggestion, i) => (
              <span 
                key={suggestion}
                className={`text-xs px-2 py-0.5 rounded ${
                  i === selectedSuggestion 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted/50 text-muted-foreground'
                }`}
              >
                {suggestion}
              </span>
            ))}
          </div>
        )}

        {/* Input line */}
        <div className="flex items-center mt-1">
          <span className="text-terminal-cyan">{getPrompt()}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-foreground caret-primary font-mono text-sm"
            autoFocus
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
          />
          <span className="w-2 h-4 bg-primary animate-cursor-blink" />
        </div>
      </div>
    </div>
  );
};
