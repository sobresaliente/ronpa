interface Props {
  isListening: boolean;
  isDisabled: boolean;
  onToggle: () => void;
}

export function MicButton({ isListening, isDisabled, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      disabled={isDisabled}
      className={`
        relative w-16 h-16 rounded-full flex items-center justify-center
        transition-all duration-200 select-none
        ${isListening
          ? 'bg-[var(--dr-pink)] mic-pulse'
          : 'bg-[var(--dr-gray)] hover:bg-[#2a2a2a]'
        }
        ${isDisabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer active:scale-95'}
        border-2 border-[var(--dr-pink)]
      `}
      title={isListening ? 'Stop recording' : 'Speak to Monokuma'}
    >
      {/* Mic icon */}
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="2" width="6" height="11" rx="3" />
        <path d="M5 10a7 7 0 0 0 14 0" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="9" y1="22" x2="15" y2="22" />
      </svg>
    </button>
  );
}
