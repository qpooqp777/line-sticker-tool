# 🎨 LINE 動態貼圖製作工具

使用 React + Vite + Tailwind + TypeScript 打造的 LINE 動態貼圖線上編輯器，符合 LINE 官方規格，支援動畫預覽與 APNG 匯出。

---

## ✨ 功能特色

- 📥 **圖片匯入** — 支援 PNG、JPG、GIF 等常見格式
- 🎬 **動畫編輯** — 時間軸控制，拖曳調整影格順序，即時預覽播放
- 🔄 **影格調整** — 支援位移、縮放、旋轉等 transform 參數
- 📤 **LINE 規格匯出** — 自動符合 LINE 官方尺寸與容量限制
- 🤖 **AI Prompt 專區** — 提供多組 AI 圖像生成提示詞範本，助你快速生成連續動畫素材
- 📋 **範本系統** — 預設常用情境範本，快速開始製作

---

## 📐 LINE 官方規格

| 項目 | 規格 |
|------|------|
| 尺寸 | 370 × 320 px |
| 最大容量 | 500 KB |
| 影格數量 | 最多 24 格 |
| 影格延遲 | 最小 500ms |
| 支援格式 | APNG |

---

## 🛠️ 技術棧

- **前端框架** — React 18 + TypeScript
- **建置工具** — Vite
- **樣式** — Tailwind CSS
- **路由** — React Router v6
- **動畫格式** — APNG

---

## 📦 安裝與執行

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 產品建置
npm run build
```

---

## 📁 專案結構

```
src/
├── components/          # UI 元件
│   ├── Toolbar/         # 工具列導航
│   ├── FrameList/       # 影格列表（拖曳排序）
│   ├── Preview/         # 動畫預覽區
│   ├── Properties/      # 影格屬性調整
│   └── Layout/          # 版面配置
├── pages/               # 頁面
│   ├── HomePage.tsx     # 首頁
│   ├── EditorPage.tsx   # 編輯器
│   ├── TemplatesPage.tsx # 範本頁
│   ├── HelpPage.tsx     # 說明頁
│   └── PromptPage.tsx  # AI Prompt 專區
├── hooks/
│   └── useStickerState.ts  # 全域狀態管理
└── types/
    └── index.ts         # TypeScript 類型定義與 LINE 規格常數
```

---

## 🎯 使用方式

### 基本製作流程

1. **新增影格** — 在編輯器點擊「新增影格」，或直接拖曳圖片到頁面
2. **調整參數** — 選取影格後，在右側面板調整位移、縮放、旋轉
3. **排列順序** — 拖曳影格調整動畫播放順序
4. **即時預覽** — 點擊播放按鈕預覽動畫效果
5. **匯出** — 完成後匯出為 APNG 格式上傳 LINE

### 使用 AI 生成連續動畫

1. 前往 **Prompt 專區**（頂部導航列 → Prompt）
2. 選擇適合的 AI 提示詞範本
3. 複製範本貼到你習慣的 AI 圖像生成工具
4. 依序生成 12 格連續動作的圖片
5. 匯入本工具進行最後編排

---

## 🔗 相關連結

- 🔗 **GitHub** — https://github.com/qpooqp777/line-sticker-tool
- 📄 **LINE 貼圖上架規範** — https://creator.line.me/zh-hant/spec/stickerSpec/

---

## 📄 License

MIT
