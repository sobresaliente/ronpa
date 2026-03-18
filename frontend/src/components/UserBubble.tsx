interface Props {
  text: string;
}

export function UserBubble({ text }: Props) {
  return (
    <div className="user-bubble px-4 py-2 max-w-[75%] ml-auto mb-3">
      <p className="text-sm opacity-60 mb-0.5" style={{ fontFamily: 'Russo One, sans-serif', fontSize: '0.65rem', letterSpacing: '0.1em' }}>
        YOU
      </p>
      <p className="m-0">{text}</p>
    </div>
  );
}
