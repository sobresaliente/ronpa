import { useEffect, useState } from 'react';

interface Props {
  text: string;
  animate?: boolean;
}

export function SpeechBubble({ text, animate = true }: Props) {
  const [displayed, setDisplayed] = useState(animate ? '' : text);
  const [done, setDone] = useState(!animate);

  useEffect(() => {
    if (!animate) {
      setDisplayed(text);
      setDone(true);
      return;
    }
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 22);
    return () => clearInterval(interval);
  }, [text, animate]);

  return (
    <div className="speech-bubble px-4 py-3 max-w-[85%] mb-5">
      <span>{displayed}</span>
      {!done && <span className="cursor" />}
    </div>
  );
}
