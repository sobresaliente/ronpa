const replysounds = [
  '/sounds/laugh.ogg',
  '/sounds/how-strange.ogg',
  '/sounds/uWu.ogg',
  '/sounds/are-you-sure.ogg',
];

const endSounds = [
  '/sounds/see-ya-later.ogg',
  '/sounds/bye-bye.ogg',
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function play(src: string) {
  const audio = new Audio(src);
  audio.volume = 0.3;
  audio.play().catch(() => {});
}

export function useMonokumaSound() {
  return {
    playReply: () => play(pickRandom(replysounds)),
    playEnd: () => play(pickRandom(endSounds)),
  };
}
