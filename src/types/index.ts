// LINE 規格常數
export const LINE_SPEC = {
  WIDTH: 370,
  HEIGHT: 320,
  MAX_FILE_SIZE: 500 * 1024, // 500KB
  MAX_FRAMES: 24,
  MIN_DELAY: 500, // ms
} as const;

// 影格類型
export interface Frame {
  id: string;
  image: string; // base64 或 URL
  delay: number;
}

// 調整參數
export interface Transform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

// 應用狀態
export interface AppState {
  frames: Frame[];
  currentFrameIndex: number;
  isPlaying: boolean;
  transform: Transform;
}
