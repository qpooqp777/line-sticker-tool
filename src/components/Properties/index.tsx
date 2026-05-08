import type { Transform } from '../../types';
import { LINE_SPEC } from '../../types';

interface PropertiesProps {
  transform: Transform;
  onChange: (transform: Partial<Transform>) => void;
  frameCount: number;
  fileSize: string;
}

export default function Properties({ transform, onChange, frameCount, fileSize }: PropertiesProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* 影像調整 */}
      <div className="bg-panel/50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-400 mb-3">🖼️ 影像調整</h3>
        
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <label className="text-xs text-gray-400 w-16">X 位置</label>
            <input
              type="range"
              min="-200"
              max="200"
              value={transform.x}
              onChange={(e) => onChange({ x: Number(e.target.value) })}
              className="flex-1"
            />
            <span className="text-xs w-12 text-right">{transform.x}px</span>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs text-gray-400 w-16">Y 位置</label>
            <input
              type="range"
              min="-200"
              max="200"
              value={transform.y}
              onChange={(e) => onChange({ y: Number(e.target.value) })}
              className="flex-1"
            />
            <span className="text-xs w-12 text-right">{transform.y}px</span>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs text-gray-400 w-16">縮放</label>
            <input
              type="range"
              min="10"
              max="200"
              value={transform.scale}
              onChange={(e) => onChange({ scale: Number(e.target.value) })}
              className="flex-1"
            />
            <span className="text-xs w-12 text-right">{transform.scale}%</span>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs text-gray-400 w-16">旋轉</label>
            <input
              type="range"
              min="-180"
              max="180"
              value={transform.rotation}
              onChange={(e) => onChange({ rotation: Number(e.target.value) })}
              className="flex-1"
            />
            <span className="text-xs w-12 text-right">{transform.rotation}°</span>
          </div>
        </div>
      </div>

      {/* LINE 規格檢查 */}
      <div className="bg-panel/50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-400 mb-3">📋 LINE 規格檢查</h3>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">尺寸</span>
            <span className="text-green-400">✓ 370×320</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">檔案大小</span>
            <span className={fileSize ? 'text-green-400' : 'text-gray-500'}>{fileSize || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">影格數</span>
            <span className={frameCount <= LINE_SPEC.MAX_FRAMES ? 'text-green-400' : 'text-red-400'}>
              {frameCount}/{LINE_SPEC.MAX_FRAMES}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
