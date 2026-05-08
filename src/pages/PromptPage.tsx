export default function PromptPage() {
  const prompts = [
    {
      id: 1,
      name: '連續動作生成',
      description: '生成同一角色的連續動作表情',
      prompt: `Create a set of 8 animated LINE sticker frames featuring [主題描述], 
with smooth continuous motion between each frame.
- Style: cute Kawaii Japanese anime style
- Size: 370x320 pixels
- Each frame should show a different pose in a sequence
- Transparent background (PNG)
- White background border
- Expressing [情緒/動作描述]
- Consistent character design across all frames`,
    },
    {
      id: 2,
      name: '12格角色貼圖集',
      description: '依上傳圖片生成連續動作',
      prompt: `✅ 12 格角色貼圖集｜Prompt 建議

請參考上傳圖片中的角色的動作，生成一張包含 12 個該動作符合邏輯的連續動作的角色貼圖集。

[角色與風格設定]
- 角色一致性：必須完全維持原圖主角的髮型、服裝、五官與整體外觀特徵
- 臉部用實際照片寫實不用重新手繪，服裝可以用手繪
- 人物符合二頭身比例（頭身比 2:1），頭大身小
- 構圖風格：畫面僅包含「角色」，不包含任何場景背景
- 畫風設定：可愛、活潑、2D平面
- 貼紙風格：角色外圍需加入粗白色外框（Sticker Style）
- 背景統一為#00FF00（純綠色），不可有雜點

[畫面佈局]
- 整體為 4×3 佈局，共 12 張貼圖
- 總尺寸：1480×960 px
- 每張小圖四周預留約 0.2cm Padding
- 12 格動作需符合邏輯的連續動作（如：揮手連續、點頭連續、轉身連續等）

[輸出格式]
- 一張大圖，內含 4×3 的 12 張貼圖
- 背景須為純綠色 #00FF00
- 每格角色均附上粗白邊`,
    },
    {
      id: 3,
      name: '反應表情系列',
      description: '生成情緒反應系列貼圖',
      prompt: `Design a series of 12 LINE dynamic sticker frames showing [角色/主題] reactions,
perfect for messaging.
- Cute anime style with big eyes
- Size: 370x320 pixels, transparent PNG
- Each frame: [情緒1], [情緒2], [情緒3]... (list emotions)
- Exaggerated expressions
- White circular background
- Japanese kawaii aesthetic
- Consistent art style`,
    },
    {
      id: 4,
      name: '打招呼系列',
      description: '日常打招呼互動貼圖',
      prompt: `Create 8 LINE sticker frames of [角色] doing greeting gestures,
suitable for everyday chat.
- Chibi character design
- 370x320 pixels, PNG with transparent background
- Actions: hello, bye, thank you, sorry, good morning, good night, yay, OK
- Cute rounded style
- Pastel color palette
- Minimal detail for small display`,
    },
    {
      id: 5,
      name: '自訂生成',
      description: '空白範本自行修改',
      prompt: `Create [數量] LINE dynamic sticker frames of [主題描述].

Specifications:
- Image size: 370 x 320 pixels
- Format: PNG with transparent background
- Style: [風格描述，如 cute anime, realistic, cartoon...]
- Mood: [情緒描述]
- Each frame should be: [動作/表情描述]
- Consistent character/art style across all frames
- White border background preferred
- High contrast colors
- Suitable for LINE messaging`,
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已複製到剪貼簿！');
  };

  return (
    <div className="flex-1 bg-dark p-8 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6">🤖 AI Prompt 專區</h2>
      <p className="text-gray-400 mb-8">
        複製以下提示詞到 AI 圖像生成工具（如 Midjourney、DALL-E、Stable Diffusion）生成 LINE 貼圖素材
      </p>

      <div className="grid gap-6">
        {prompts.map((item) => (
          <div
            key={item.id}
            className="bg-panel/50 rounded-xl p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
              <button
                onClick={() => copyToClipboard(item.prompt)}
                className="px-4 py-2 bg-accent text-white rounded-lg text-sm hover:opacity-85 transition-all"
              >
                📋 複製
              </button>
            </div>
            
            <pre className="bg-dark/50 p-4 rounded-lg text-sm text-gray-300 whitespace-pre-wrap font-mono overflow-x-auto">
              {item.prompt}
            </pre>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-panel/30 rounded-xl p-6">
        <h3 className="font-semibold mb-3">💡 使用技巧</h3>
        <ul className="text-gray-400 text-sm space-y-2">
          <li>• 生成時請務必包含 <code className="bg-dark px-2 py-1 rounded">370x320 pixels</code> 或 <code className="bg-dark px-2 py-1 rounded">LINE sticker</code> 關鍵詞</li>
          <li>• 使用 <code className="bg-dark px-2 py-1 rounded">transparent background</code> 確保背景透明</li>
          <li>• <code className="bg-dark px-2 py-1 rounded">consistent character</code> 保持角色一致性</li>
          <li>• 建議一次生成 8-12 張，太多可能導致風格不一致</li>
        </ul>
      </div>
    </div>
  );
}
