import { useState, useCallback, useRef, useEffect } from 'react';
import type { Frame, Transform } from '../types';
import { LINE_SPEC } from '../types';
import FrameList from '../components/FrameList';
import Preview from '../components/Preview';
import Properties from '../components/Properties';

interface EditorPageProps {
  frames: Frame[];
  currentIndex: number;
  isPlaying: boolean;
  transform: Transform;
  onAddFrame: (image: string) => void;
  onDeleteFrame: (id: string) => void;
  onSelectFrame: (index: number) => void;
  onTransformChange: (transform: Partial<Transform>) => void;
  onPlay: () => void;
  onStop: () => void;
}

export default function EditorPage({
  frames,
  currentIndex,
  isPlaying,
  transform,
  onAddFrame,
  onDeleteFrame,
  onSelectFrame,
  onTransformChange,
  onPlay,
  onStop,
}: EditorPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileSize, setFileSize] = useState('');

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          onAddFrame(result);
        }
      };
      reader.readAsDataURL(file);
    });
    
    e.target.value = '';
  }, [onAddFrame]);

  useEffect(() => {
    if (frames.length > 0) {
      const estimatedSize = frames.length * 20 * 1024;
      setFileSize(estimatedSize > LINE_SPEC.MAX_FILE_SIZE ? `${(estimatedSize / 1024).toFixed(0)}KB (過大)` : `${(estimatedSize / 1024).toFixed(0)}KB`);
    } else {
      setFileSize('');
    }
  }, [frames]);

  return (
    <>
      {/* 左側素材庫 */}
      <aside className="w-60 bg-panel border-r border-white/10 p-3 overflow-y-auto">
        <FrameList
          frames={frames}
          currentIndex={currentIndex}
          onSelect={onSelectFrame}
          onDelete={onDeleteFrame}
        />
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="mt-3 w-full px-4 py-2 bg-light text-white rounded-md hover:bg-light/80 transition-all text-sm"
        >
          + 新增影格
        </button>

        <div className="mt-4 bg-panel/50 rounded-lg p-3">
          <h4 className="text-xs text-gray-400 mb-2">延遲設定</h4>
          <input
            type="number"
            min={LINE_SPEC.MIN_DELAY}
            step={100}
            defaultValue={500}
            className="w-full px-3 py-2 bg-dark border border-white/10 rounded text-sm"
            placeholder="延遲 (ms)"
          />
        </div>
      </aside>

      {/* 中間預覽區 */}
      <Preview
        frames={frames}
        currentIndex={currentIndex}
        transform={transform}
        isPlaying={isPlaying}
      />

      {/* 播放控制 */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex items-center gap-3 bg-panel/90 backdrop-blur px-4 py-2 rounded-full">
        <button
          onClick={isPlaying ? onStop : onPlay}
          className="px-4 py-1 bg-accent text-white rounded-full text-sm font-medium"
        >
          {isPlaying ? '⏹ 停止' : '▶ 播放'}
        </button>
        <span className="text-sm text-gray-400">
          {frames.length > 0 ? `${currentIndex + 1} / ${frames.length}` : '0 / 0'}
        </span>
      </div>

      {/* 右側屬性 */}
      <aside className="w-60 bg-panel border-l border-white/10 p-3 overflow-y-auto">
        <Properties
          transform={transform}
          onChange={onTransformChange}
          frameCount={frames.length}
          fileSize={fileSize}
        />
      </aside>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />
    </>
  );
}
