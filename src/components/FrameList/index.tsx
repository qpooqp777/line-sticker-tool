import type { Frame } from '../../types';

interface FrameListProps {
  frames: Frame[];
  currentIndex: number;
  onSelect: (index: number) => void;
  onDelete: (id: string) => void;
}

export default function FrameList({ frames, currentIndex, onSelect, onDelete }: FrameListProps) {
  return (
    <div className="bg-panel/50 rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-400 mb-3">📁 素材庫</h3>
      
      <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto">
        {frames.map((frame, index) => (
          <div
            key={frame.id}
            onClick={() => onSelect(index)}
            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all ${
              index === currentIndex
                ? 'bg-accent'
                : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            <img
              src={frame.image}
              alt={`影格 ${index + 1}`}
              className="w-14 h-12 object-contain bg-white rounded"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">影格 {index + 1}</div>
              <div className="text-xs text-gray-400">{frame.delay}ms</div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(frame.id);
              }}
              className="px-2 py-1 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded transition-all"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {frames.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          尚未匯入圖片
        </div>
      )}
    </div>
  );
}
