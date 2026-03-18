import { useRef, useState, useCallback, useEffect } from 'react';

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  0: { transcript: string };
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export interface UseSpeechRecognitionReturn {
  isListening: boolean;
  interimTranscript: string;
  isSupported: boolean;
  error: string | null;
  startListening: () => void;
  stopListening: () => string; // returns the accumulated transcript
}

export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const isSupported = Boolean(SpeechRecognition);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Accumulates confirmed final text across multiple utterances
  const confirmedRef = useRef('');
  // Latest interim chunk
  const interimRef = useRef('');

  const startListening = useCallback(() => {
    if (!isSupported || isListening) return;
    setError(null);
    setInterimTranscript('');
    confirmedRef.current = '';
    interimRef.current = '';

    const recognition = new SpeechRecognition!();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          confirmedRef.current += (confirmedRef.current ? ' ' : '') + text.trim();
          interimRef.current = '';
        } else {
          interim += text;
        }
      }
      interimRef.current = interim;
      setInterimTranscript(interim);
    };

    recognition.onerror = (event) => {
      if (event.error === 'no-speech') return;
      setError(event.error === 'not-allowed'
        ? 'Microphone access denied.'
        : `Speech error: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript('');
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [isSupported, isListening, SpeechRecognition]);

  // Stops and returns the full transcript (confirmed + any trailing interim)
  const stopListening = useCallback((): string => {
    recognitionRef.current?.stop();
    setIsListening(false);
    setInterimTranscript('');
    const full = [confirmedRef.current, interimRef.current.trim()]
      .filter(Boolean)
      .join(' ');
    confirmedRef.current = '';
    interimRef.current = '';
    return full;
  }, []);

  return { isListening, interimTranscript, isSupported, error, startListening, stopListening };
}
