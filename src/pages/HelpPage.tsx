export default function HelpPage() {
  return (
    <div className="flex-1 bg-dark p-8 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6">❓ 說明</h2>
      
      <div className="max-w-2xl space-y-6">
        <div className="bg-panel/50 rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-3">📥 匯入圖片</h3>
          <p className="text-gray-400">
            點擊「匯入圖片」按鈕，選擇 PNG、JPG、GIF 等格式的圖片。
            可一次選擇多張圖片，每張圖片會成為一個影格。
          </p>
        </div>

        <div className="bg-panel/50 rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-3">🎬 動畫預覽</h3>
          <p className="text-gray-400">
            點擊「播放」按鈕預覽動畫效果。可以調整影格的延遲時間來控制播放速度。
            最小延遲為 500ms，符合 LINE 規範。
          </p>
        </div>

        <div className="bg-panel/50 rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-3">🖼️ 影像調整</h3>
          <p className="text-gray-400">
            在右側面板可以調整 X/Y 位置、縮放比例和旋轉角度。
            調整結果會即時顯示在預覽區。
          </p>
        </div>

        <div className="bg-panel/50 rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-3">📤 匯出規範</h3>
          <ul className="text-gray-400 list-disc list-inside space-y-1">
            <li>尺寸：370 × 320 像素</li>
            <li>格式：APNG (動畫 PNG)</li>
            <li>檔案大小：最大 500KB</li>
            <li>影格數：最多 24 張</li>
            <li>影格延遲：最少 500ms</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
