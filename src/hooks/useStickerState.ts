import { useState, useCallback } from 'react';
import type { Frame, Transform } from '../types';

interface UseStickerStateReturn {
  frames: Frame[];
  currentFrameIndex: number;
  isPlaying: boolean;
  transform: Transform;
  addFrame: (image: string) => void;
  deleteFrame: (id: string) => void;
  selectFrame: (index: number) => void;
  updateFrameDelay: (id: string, delay: number) => void;
  setTransform: (transform: Partial<Transform>) => void;
  setPlaying: (playing: boolean) => void;
}

export function useStickerState(): UseStickerStateReturn {
  const [frames, setFrames] = useState<Frame[]>([]);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [transform, setTransformState] = useState<Transform>({
    x: 0,
    y: 0,
    scale: 100,
    rotation: 0,
  });

  const addFrame = useCallback((image: string) => {
    const newFrame: Frame = {
      id: `frame-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      image,
      delay: 500,
    };
    setFrames((prev) => [...prev, newFrame]);
  }, []);

  const deleteFrame = useCallback((id: string) => {
    setFrames((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const selectFrame = useCallback((index: number) => {
    setCurrentFrameIndex(index);
  }, []);

  const updateFrameDelay = useCallback((id: string, delay: number) => {
    setFrames((prev) =>
      prev.map((f) => (f.id === id ? { ...f, delay } : f))
    );
  }, []);

  const setTransform = useCallback((newTransform: Partial<Transform>) => {
    setTransformState((prev) => ({ ...prev, ...newTransform }));
  }, []);

  const setPlaying = useCallback((playing: boolean) => {
    setIsPlaying(playing);
  }, []);

  return {
    frames,
    currentFrameIndex,
    isPlaying,
    transform,
    addFrame,
    deleteFrame,
    selectFrame,
    updateFrameDelay,
    setTransform,
    setPlaying,
  };
}
