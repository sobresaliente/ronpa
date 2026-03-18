import { useState } from 'react';

interface Props {
  onAnswer: () => void;
}

export function CallScreen({ onAnswer }: Props) {
  const [declined, setDeclined] = useState(false);

  return (
    <div className="relative flex-1 overflow-hidden flex flex-col" style={{ background: '#0a0a0a' }}>

      {/* Wallpaper background */}
      <Wallpaper />

      {/* Top status bar */}
      <div className="relative z-10 pt-12 px-6 flex justify-between items-center">
        <span className="text-white/40 text-xs tracking-widest font-dr">HOPE'S PEAK ACADEMY</span>
        <span className="text-white/40 text-xs">&#9679; &#9679; &#9679;</span>
      </div>

      {/* Main content — avatar + name */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-6">
        {/* Avatar ring */}
        <div className="relative">
          <div
            className="rounded-full flex items-center justify-center"
            style={{
              width: 120,
              height: 120,
              background: 'linear-gradient(135deg, #1a1a1a 50%, #f5f5f0 50%)',
              border: '3px solid rgba(255,45,107,0.6)',
              boxShadow: '0 0 32px rgba(255,45,107,0.25)',
            }}
          >
            {/* Monokuma "M" glyph */}
            <svg viewBox="0 0 60 60" width="70" height="70">
              {/* Left half black, right half white bear face */}
              <circle cx="30" cy="32" r="22" fill="#f5f5f0"/>
              <path d="M30 10 A22 22 0 0 1 30 54 Z" fill="#1a1a1a"/>
              <circle cx="16" cy="18" r="8" fill="#1a1a1a"/>
              <circle cx="44" cy="18" r="8" fill="#f5f5f0"/>
              <circle cx="22" cy="31" r="5" fill="#cc0000"/>
              <circle cx="22" cy="31" r="2.5" fill="#111"/>
              <circle cx="38" cy="31" r="4.5" fill="#1a1a1a"/>
              <ellipse cx="18" cy="38" rx="4" ry="2.5" fill="rgba(255,45,107,0.5)"/>
            </svg>
          </div>
          {/* Pulsing ring */}
          {!declined && (
            <div className="absolute inset-0 rounded-full answer-ring pointer-events-none" />
          )}
        </div>

        {/* Name */}
        <div className="text-center">
          <p className="text-white/50 text-sm tracking-[0.3em] uppercase mb-2">
            {declined ? 'Nice try...' : 'Incoming FaceTime'}
          </p>
          <h1 className="font-dr text-white tracking-widest drop-shadow-lg" style={{ fontSize: '3rem' }}>
            MONOKUMA
          </h1>
          {declined ? (
            <p className="text-[var(--dr-pink)] text-lg mt-3 italic">
              "You can't decline despair! Upupupu~"
            </p>
          ) : (
            <p className="text-white/40 text-sm mt-2 tracking-widest">
              Headmaster · Hope's Peak Academy
            </p>
          )}
        </div>
      </div>

      {/* Bottom buttons */}
      <div className="relative z-10 pb-16 flex justify-center gap-24">
        {declined ? (
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={onAnswer}
              className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-400 active:scale-95 transition-all shadow-xl answer-ring"
            >
              <PhoneIcon size={32} />
            </button>
            <span className="text-white/60 text-sm">Accept</span>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={() => setDeclined(true)}
                className="w-20 h-20 rounded-full bg-[var(--dr-red)] flex items-center justify-center hover:bg-red-400 active:scale-95 transition-all shadow-xl"
              >
                <PhoneEndIcon size={32} />
              </button>
              <span className="text-white/60 text-sm">Decline</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={onAnswer}
                className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-400 active:scale-95 transition-all shadow-xl answer-ring"
              >
                <PhoneIcon size={32} />
              </button>
              <span className="text-white/60 text-sm">Accept</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Wallpaper() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 30% 50%, rgba(255,45,107,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(180,0,80,0.1) 0%, transparent 50%), #0a0a0a'
      }} />

      {/* Diagonal stripes — Danganronpa trial floor aesthetic */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 41px)',
      }} />
      <div className="absolute inset-0" style={{
        backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 41px)',
      }} />

      {/* Pink glow blobs */}
      <div className="absolute" style={{
        top: '15%', left: '-10%',
        width: 300, height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,107,0.08) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div className="absolute" style={{
        bottom: '20%', right: '-5%',
        width: 250, height: 250,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,107,0.06) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }} />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32" style={{
        borderRight: '1px solid rgba(255,45,107,0.15)',
        borderBottom: '1px solid rgba(255,45,107,0.15)',
        borderBottomRightRadius: 128,
      }} />
      <div className="absolute bottom-0 right-0 w-32 h-32" style={{
        borderLeft: '1px solid rgba(255,45,107,0.15)',
        borderTop: '1px solid rgba(255,45,107,0.15)',
        borderTopLeftRadius: 128,
      }} />
    </div>
  );
}

function PhoneIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="white">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  );
}

function PhoneEndIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="white">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" transform="rotate(135 12 12)" />
    </svg>
  );
}
