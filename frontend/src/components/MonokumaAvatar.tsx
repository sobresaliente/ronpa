// Sprite sheet: 3 cols × 5 rows, each cell 746×572px
// Display size: 240×184px (scale factor ~0.322)
const SPRITE_W = 240;
const SPRITE_H = 184;
const SHEET_W = 720;  // 2239 * 0.322
const SHEET_H = 920;  // 2860 * 0.322

const sprites = {
  idle:      { col: 0, row: 0 },
  talking:   { col: 1, row: 0 },
  laughing:  { col: 1, row: 1 },
  listening: { col: 2, row: 1 }, // arm raised
} as const;

interface Props {
  state: 'idle' | 'talking' | 'laughing' | 'listening';
}

export function MonokumaAvatar({ state }: Props) {
  const { col, row } = sprites[state];
  const bgX = -(col * SPRITE_W);
  const bgY = -(row * SPRITE_H);

  return (
    <div
      className={state === 'idle' ? 'avatar-bob' : ''}
      style={{
        width: SPRITE_W,
        height: SPRITE_H,
        backgroundImage: 'url(/monokuma-sprites.png)',
        backgroundSize: `${SHEET_W}px ${SHEET_H}px`,
        backgroundPosition: `${bgX}px ${bgY}px`,
        backgroundRepeat: 'no-repeat',
        imageRendering: 'auto',
      }}
    />
  );
}
