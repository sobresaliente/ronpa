import { useState } from 'react';
import { CallScreen } from './components/CallScreen';
import { ChatView } from './components/ChatView';

type Screen = 'idle' | 'in-call';

function App() {
  const [screen, setScreen] = useState<Screen>('idle');

  return screen === 'idle'
    ? <CallScreen onAnswer={() => setScreen('in-call')} />
    : <ChatView onHangUp={() => setScreen('idle')} />;
}

export default App;
