import { useEffect, useRef } from 'react';
import type { Frame, Transform } from '../../types';

interface PreviewProps {
  frames: Frame[];
  currentIndex: number;
  transform: Transform;
  isPlaying: boolean;
}

export default function Preview({ frames, currentIndex, transform, isPlaying }: PreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (frames.length === 0) return;
    
    const img = new Image();
    img.src = frames[currentIndex].image;
    img.onload = () => {
      imgRef.current = img;
      drawFrame();
    };
  }, [frames, currentIndex]);

  useEffect(() => {
    drawFrame();
  }, [transform]);

  const drawFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imgRef.current) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((transform.rotation * Math.PI) / 180);
    ctx.scale(transform.scale / 100, transform.scale / 100);
    ctx.drawImage(
      imgRef.current,
      -imgRef.current.width / 2 + transform.x,
      -imgRef.current.height / 2 + transform.y
    );
    ctx.restore();
  };

  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-[#0d0d1a] gap-4">
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={370}
          height={320}
          className="bg-white rounded-lg shadow-xl"
        />
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          370 × 320 px
        </div>
        {isPlaying && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded animate-pulse">
            播放中
          </div>
        )}
      </div>
    </div>
  );
}
