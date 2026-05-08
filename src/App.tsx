import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useCallback, useRef, useEffect } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import EditorPage from './pages/EditorPage';
import TemplatesPage from './pages/TemplatesPage';
import HelpPage from './pages/HelpPage';
import PromptPage from './pages/PromptPage';
import { useStickerState } from './hooks/useStickerState';
import type { Transform } from './types';

function App() {
  const state = useStickerState();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileSize, setFileSize] = useState('');

  const handleImport = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          state.addFrame(result);
        }
      };
      reader.readAsDataURL(file);
    });
    
    e.target.value = '';
  }, [state.addFrame]);

  const handleExport = useCallback(() => {
    if (state.frames.length === 0) {
      alert('請先匯入圖片');
      return;
    }
    alert('APNG 匯出功能待整合，建議使用 LINE Studio');
  }, [state.frames]);

  const handlePreview = useCallback(() => {
    if (state.frames.length < 2) {
      alert('需要至少2個影格才能預覽');
      return;
    }
    state.setPlaying(!state.isPlaying);
  }, [state]);

  // 估算檔案大小
  useEffect(() => {
    if (state.frames.length > 0) {
      const estimatedSize = state.frames.length * 20 * 1024;
      setFileSize(estimatedSize > 500 * 1024 ? `${(estimatedSize / 1024).toFixed(0)}KB (過大)` : `${(estimatedSize / 1024).toFixed(0)}KB`);
    } else {
      setFileSize('');
    }
  }, [state.frames]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout
              toolbarProps={{
                onImport: handleImport,
                onExport: handleExport,
                onPreview: handlePreview,
              }}
            />
          }
        >
          <Route index element={<HomePage />} />
          <Route
            path="editor"
            element={
              <EditorPage
                frames={state.frames}
                currentIndex={state.currentFrameIndex}
                isPlaying={state.isPlaying}
                transform={state.transform}
                onAddFrame={state.addFrame}
                onDeleteFrame={state.deleteFrame}
                onSelectFrame={state.selectFrame}
                onTransformChange={state.setTransform}
                onPlay={() => state.setPlaying(true)}
                onStop={() => state.setPlaying(false)}
              />
            }
          />
          <Route path="templates" element={<TemplatesPage />} />
          <Route path="prompt" element={<PromptPage />} />
          <Route path="help" element={<HelpPage />} />
        </Route>
      </Routes>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />
    </BrowserRouter>
  );
}

export default App;
