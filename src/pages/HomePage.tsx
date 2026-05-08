import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-dark p-8">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">🎨 LINE 動態貼圖製作工具</h1>
        <p className="text-gray-400 text-lg mb-8">
          輕鬆製作 LINE 動態貼圖，符合官方規格，支援動畫預覽與匯出
        </p>
        
        <div className="grid grid-cols-3 gap-6 mb-12">
          <div className="bg-panel/50 rounded-xl p-6">
            <div className="text-3xl mb-3">📥</div>
            <h3 className="font-semibold mb-2">匯入圖片</h3>
            <p className="text-sm text-gray-400">支援 PNG、JPG、GIF 等格式</p>
          </div>
          <div className="bg-panel/50 rounded-xl p-6">
            <div className="text-3xl mb-3">🎬</div>
            <h3 className="font-semibold mb-2">動畫編輯</h3>
            <p className="text-sm text-gray-400">時間軸控制，即時預覽</p>
          </div>
          <div className="bg-panel/50 rounded-xl p-6">
            <div className="text-3xl mb-3">📤</div>
            <h3 className="font-semibold mb-2">匯出 APNG</h3>
            <p className="text-sm text-gray-400">符合 LINE 官方規格</p>
          </div>
        </div>

        <Link
          to="/editor"
          className="inline-block px-8 py-3 bg-accent text-white rounded-lg text-lg font-medium hover:opacity-85 transition-all"
        >
          開始製作 →
        </Link>
      </div>
    </div>
  );
}
