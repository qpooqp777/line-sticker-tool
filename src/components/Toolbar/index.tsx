import { Link, useLocation } from 'react-router-dom';

interface ToolbarProps {
  onImport: () => void;
  onExport: () => void;
  onPreview: () => void;
}

export default function Toolbar({ onImport, onExport, onPreview }: ToolbarProps) {
  const location = useLocation();

  return (
    <header className="flex items-center justify-between px-5 py-3 bg-panel border-b border-white/10">
      <h1 className="text-lg font-semibold text-white">
        🎨 LINE 動態貼圖製作工具
      </h1>

      <div className="flex items-center gap-3">
        <button
          onClick={onImport}
          className="px-4 py-2 bg-accent text-white rounded-md hover:opacity-85 transition-all text-sm font-medium"
        >
          📥 匯入圖片
        </button>
        <button
          onClick={onPreview}
          className="px-4 py-2 bg-light text-white rounded-md hover:opacity-85 transition-all text-sm font-medium"
        >
          ▶️ 預覽
        </button>
        <button
          onClick={onExport}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:opacity-85 transition-all text-sm font-medium"
        >
          📤 匯出 APNG
        </button>
      </div>

      <nav className="flex gap-4 text-sm">
        <Link
          to="/"
          className={`px-3 py-1 rounded transition-all ${
            location.pathname === '/' ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          首頁
        </Link>
        <Link
          to="/editor"
          className={`px-3 py-1 rounded transition-all ${
            location.pathname === '/editor' ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          編輯器
        </Link>
        <Link
          to="/templates"
          className={`px-3 py-1 rounded transition-all ${
            location.pathname === '/templates' ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          範本
        </Link>
        <Link
          to="/prompt"
          className={`px-3 py-1 rounded transition-all ${
            location.pathname === '/prompt' ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          Prompt
        </Link>
        <Link
          to="/help"
          className={`px-3 py-1 rounded transition-all ${
            location.pathname === '/help' ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          說明
        </Link>
      </nav>
    </header>
  );
}
