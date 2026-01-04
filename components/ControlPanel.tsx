
import React, { useRef } from 'react';

interface ControlPanelProps {
  onImageUpload: (file: File) => void;
  onPromptSubmit: (prompt: string) => void;
  isProcessing: boolean;
  hasImage: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ 
  onImageUpload, 
  onPromptSubmit, 
  isProcessing,
  hasImage
}) => {
  const [prompt, setPrompt] = React.useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isProcessing) {
      onPromptSubmit(prompt);
      setPrompt('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const suggestions = [
    "Add a retro 80s neon filter",
    "Make it look like an oil painting",
    "Add a golden hour glow",
    "Remove the person in the background",
    "Change the sky to a starry night"
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">1. Select Asset</label>
        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`
            cursor-pointer group flex items-center justify-between p-4 rounded-xl border transition-all
            ${hasImage ? 'border-blue-500/50 bg-blue-500/5' : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'}
          `}
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${hasImage ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
              <i className={`fa-solid ${hasImage ? 'fa-check' : 'fa-upload'}`}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">
                {hasImage ? 'Image Loaded' : 'Upload Image'}
              </p>
              <p className="text-xs text-slate-500">JPEG, PNG supported</p>
            </div>
          </div>
          <button className="text-xs font-bold text-blue-500 group-hover:underline">
            {hasImage ? 'Replace' : 'Browse'}
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-4">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500">2. Command Gemini</label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={!hasImage || isProcessing}
              placeholder={hasImage ? "What would you like to change? (e.g. 'Add a vintage filter')" : "Please upload an image first"}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 min-h-[120px] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              disabled={!hasImage || isProcessing || !prompt.trim()}
              className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:shadow-none flex items-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Processing
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-sparkles"></i>
                  Run Lab
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Suggestions</label>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => hasImage && !isProcessing && setPrompt(s)}
              disabled={!hasImage || isProcessing}
              className="px-3 py-1.5 rounded-full border border-slate-800 text-[11px] text-slate-400 hover:text-white hover:border-slate-600 transition-all disabled:opacity-30"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
