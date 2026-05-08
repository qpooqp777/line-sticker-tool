export default function TemplatesPage() {
  const templates = [
    { id: 1, name: '可愛動物', emoji: '🐱', frames: 8 },
    { id: 2, name: '表情包', emoji: '😄', frames: 12 },
    { id: 3, name: '節日祝福', emoji: '🎄', frames: 16 },
  ];

  return (
    <div className="flex-1 bg-dark p-8 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6">📋 範本庫</h2>
      
      <div className="grid grid-cols-3 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className="bg-panel/50 rounded-xl p-6 hover:bg-panel/70 transition-all cursor-pointer"
          >
            <div className="text-5xl mb-4 text-center">{template.emoji}</div>
            <h3 className="font-semibold text-center mb-2">{template.name}</h3>
            <p className="text-sm text-gray-400 text-center">
              {template.frames} 影格
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center text-gray-500">
        更多範本陸續新增中...
      </div>
    </div>
  );
}
