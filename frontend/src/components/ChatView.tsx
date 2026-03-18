import { useEffect, useRef, useState } from 'react';
import { MonokumaAvatar } from './MonokumaAvatar';
import { MicButton } from './MicButton';
import { useChat } from '../hooks/useChat';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useMonokumaSound } from '../hooks/useMonokumaSound';

interface Props {
  onHangUp: () => void;
}

export function ChatView({ onHangUp }: Props) {
  const { messages, sendMessage, isLoading, error } = useChat();
  const { playReply, playEnd } = useMonokumaSound();
  const [avatarState, setAvatarState] = useState<'idle' | 'talking' | 'laughing'>('idle');
  const [seconds, setSeconds] = useState(0);
  const [visibleReply, setVisibleReply] = useState<string | null>(null);
  const [displayedReply, setDisplayedReply] = useState('');
  const [typingDone, setTypingDone] = useState(false);
  const lastPlayedId = useRef<string | null>(null);

  const { isListening, interimTranscript, isSupported, error: micError, startListening, stopListening } =
    useSpeechRecognition();

  const handleMicToggle = () => {
    if (isListening) {
      const transcript = stopListening();
      if (transcript) sendMessage(transcript);
    } else {
      startListening();
    }
  };

  // Call timer
  useEffect(() => {
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Avatar state
  useEffect(() => {
    if (isListening) {
      setAvatarState('listening');
    } else if (isLoading) {
      setAvatarState('talking');
    } else if (messages.length > 0 && messages[messages.length - 1].role === 'monokuma') {
      setAvatarState('laughing');
      const t = setTimeout(() => setAvatarState('idle'), 3000);
      return () => clearTimeout(t);
    } else {
      setAvatarState('idle');
    }
  }, [isListening, isLoading, messages]);

  // Show latest Monokuma reply as overlay with typewriter
  useEffect(() => {
    const last = messages.findLast(m => m.role === 'monokuma');
    if (!last) return;
    setVisibleReply(last.text);
    setDisplayedReply('');
    setTypingDone(false);
    if (lastPlayedId.current !== last.id) {
      lastPlayedId.current = last.id;
      playReply();
    }
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayedReply(last.text.slice(0, i));
      if (i >= last.text.length) {
        clearInterval(id);
        setTypingDone(true);
      }
    }, 20);
    return () => clearInterval(id);
  }, [messages]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="relative flex-1 overflow-hidden bg-black">

      {/* Full-screen Monokuma */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div style={{ transform: 'scale(2.4)', transformOrigin: 'center 45%' }}>
          <MonokumaAvatar state={avatarState} />
        </div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.65) 100%)',
      }} />
      {/* Bottom fade for controls */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none" style={{
        background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
      }} />
      {/* Top fade for header */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none" style={{
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 100%)',
      }} />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-20 pt-4 px-4 flex items-start justify-between">
        <div>
          <p className="font-dr text-white text-lg leading-tight tracking-wide">Monokuma</p>
          <p className="text-white/50 text-xs">
            {isLoading ? 'thinking...' : isListening ? 'listening...' : formatTime(seconds)}
          </p>
        </div>
        <button
          className="px-5 py-1.5 rounded-full bg-[var(--dr-red)] text-white font-semibold text-sm hover:bg-red-400 active:scale-95 transition-all shadow-lg"
          onClick={() => { playEnd(); onHangUp(); }}
        >
          End
        </button>
      </div>

      {/* Monokuma's reply bubble — centered overlay */}
      {visibleReply && (
        <div className="absolute left-4 right-4 z-20" style={{ bottom: '140px' }}>
          <div className="speech-bubble px-4 py-3 max-w-sm mx-auto">
            <span>{displayedReply}</span>
            {!typingDone && <span className="cursor" />}
          </div>
        </div>
      )}

      {/* Loading dots */}
      {isLoading && !visibleReply && (
        <div className="absolute left-4 right-4 z-20" style={{ bottom: '140px' }}>
          <div className="speech-bubble px-4 py-3 max-w-[120px] mx-auto">
            <span className="flex gap-1">
              {[0, 150, 300].map(d => (
                <span key={d} className="w-2 h-2 rounded-full bg-[var(--dr-black)] animate-bounce" style={{ animationDelay: `${d}ms` }} />
              ))}
            </span>
          </div>
        </div>
      )}

      {/* Error */}
      {(error || micError) && (
        <div className="absolute left-4 right-4 z-20 text-center" style={{ bottom: '140px' }}>
          <p className="text-[var(--dr-red)] text-sm bg-black/60 rounded px-3 py-1 inline-block">{error || micError}</p>
        </div>
      )}

      {/* Bottom controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-10 px-6 flex items-end justify-center">

        {/* Mic button — centre */}
        <MicButton
          isListening={isListening}
          isDisabled={isLoading || !isSupported}
          onToggle={handleMicToggle}
        />


      </div>
    </div>
  );
}
