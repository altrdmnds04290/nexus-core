// ============================================================
// NYX ASSISTANT BEHAVIORS - Hook for life-like behaviors
// ============================================================

import { useState, useEffect, useCallback, useRef } from 'react';
import { generateIdleBehavior, getRandomQuip, NYX_SONGS, NyxBehavior, NyxMood } from '@/lib/nyx/nyxAssistant';
import { notificationBridge, NexusNotification } from '@/lib/native/bridge';

interface UseNyxBehaviorsConfig {
  isListening: boolean;
  isSpeaking: boolean;
  speak: (text: string) => Promise<void>;
  isUserTyping: boolean;
}

interface NyxBehaviorsState {
  currentBehavior: NyxBehavior | null;
  mood: NyxMood;
  isSinging: boolean;
  currentSong: string | null;
  isTypingAlong: boolean;
  notifications: NexusNotification[];
  quip: string | null;
}

export function useNyxBehaviors({ isListening, isSpeaking, speak, isUserTyping }: UseNyxBehaviorsConfig): NyxBehaviorsState {
  const [currentBehavior, setCurrentBehavior] = useState<NyxBehavior | null>(null);
  const [mood, setMood] = useState<NyxMood>('idle');
  const [isSinging, setIsSinging] = useState(false);
  const [currentSong, setCurrentSong] = useState<string | null>(null);
  const [isTypingAlong, setIsTypingAlong] = useState(false);
  const [notifications, setNotifications] = useState<NexusNotification[]>([]);
  const [quip, setQuip] = useState<string | null>(null);
  const behaviorTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const quipTimerRef = useRef<ReturnType<typeof setTimeout>>();

  // Sync typing state
  useEffect(() => {
    setIsTypingAlong(isUserTyping);
    if (isUserTyping) {
      setMood('focused');
    }
  }, [isUserTyping]);

  // Update mood based on state
  useEffect(() => {
    if (isSpeaking) setMood('happy');
    else if (isListening) setMood('curious');
    else if (isSinging) setMood('happy');
    else if (isUserTyping) setMood('focused');
    else setMood('idle');
  }, [isSpeaking, isListening, isSinging, isUserTyping]);

  // Idle behavior loop
  useEffect(() => {
    if (isListening || isSpeaking || isSinging) return;

    const runBehavior = () => {
      const behavior = generateIdleBehavior();
      setCurrentBehavior(behavior);

      if (behavior.type === 'sing' && behavior.data?.song) {
        setIsSinging(true);
        setCurrentSong(behavior.data.song.lyrics);
        setTimeout(() => {
          setIsSinging(false);
          setCurrentSong(null);
        }, behavior.duration);
      }

      behaviorTimerRef.current = setTimeout(() => {
        setCurrentBehavior(null);
        // Next behavior in 4-10 seconds
        behaviorTimerRef.current = setTimeout(runBehavior, 4000 + Math.random() * 6000);
      }, behavior.duration);
    };

    // Start first behavior after 3 seconds
    behaviorTimerRef.current = setTimeout(runBehavior, 3000);

    return () => {
      if (behaviorTimerRef.current) clearTimeout(behaviorTimerRef.current);
    };
  }, [isListening, isSpeaking, isSinging]);

  // Random quips
  useEffect(() => {
    const showQuip = () => {
      if (isSpeaking || isListening || isSinging) return;
      
      if (Math.random() > 0.6) {
        const q = getRandomQuip();
        setQuip(q);
        setTimeout(() => setQuip(null), 4000);
      }
      quipTimerRef.current = setTimeout(showQuip, 15000 + Math.random() * 20000);
    };

    quipTimerRef.current = setTimeout(showQuip, 10000);
    return () => { if (quipTimerRef.current) clearTimeout(quipTimerRef.current); };
  }, [isSpeaking, isListening, isSinging]);

  // Load notifications
  useEffect(() => {
    const loadNotifications = async () => {
      const notifs = await notificationBridge.getActiveNotifications();
      setNotifications(notifs);
    };
    loadNotifications();

    // Poll every 30 seconds
    const interval = setInterval(loadNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  // Sing on command
  const startSinging = useCallback(async () => {
    const song = NYX_SONGS[Math.floor(Math.random() * NYX_SONGS.length)];
    setIsSinging(true);
    setCurrentSong(song.lyrics);
    setMood('happy');

    try {
      await speak(song.lyrics);
    } catch { /* voice not available */ }

    setTimeout(() => {
      setIsSinging(false);
      setCurrentSong(null);
      setMood('idle');
    }, 4000);
  }, [speak]);

  return {
    currentBehavior,
    mood,
    isSinging,
    currentSong,
    isTypingAlong,
    notifications,
    quip,
  };
}
