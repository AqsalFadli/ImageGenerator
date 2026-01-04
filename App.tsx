
import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import ImageComparison from './components/ImageComparison';
import ControlPanel from './components/ControlPanel';
import { GeminiService } from './services/gemini';
import { ImageState, HistoryItem } from './types';

const App: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({
    original: null,
    edited: null,
    mimeType: null,
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageState({
        original: e.target?.result as string,
        edited: null,
        mimeType: file.type,
      });
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handlePromptSubmit = async (prompt: string) => {
    if (!imageState.original || !imageState.mimeType) return;

    setIsProcessing(true);
    setError(null);

    try {
      const gemini = GeminiService.getInstance();
      const result = await gemini.editImage(imageState.original, imageState.mimeType, prompt);
      
      setImageState(prev => ({
        ...prev,
        edited: result.imageUrl
      }));

      // Add to history
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        prompt: prompt,
        resultUrl: result.imageUrl,
        timestamp: Date.now(),
      };
      setHistory(prev => [newItem, ...prev].slice(0, 10)); // Keep last 10
    } catch (err: any) {
      setError(err.message || "Failed to edit image. Please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const resetAll = () => {
    setImageState({ original: null, edited: null, mimeType: null });
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-28 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Editor & Controls */}
        <div className="lg:col-span-4 space-y-8 order-2 lg:order-1">
          <div className="glass rounded-2xl p-6 border border-slate-800">
            <ControlPanel 
              onImageUpload={handleImageUpload}
              onPromptSubmit={handlePromptSubmit}
              isProcessing={isProcessing}
              hasImage={!!imageState.original}
            />
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
              <i className="fa-solid fa-circle-exclamation text-red-500 mt-1"></i>
              <div className="text-xs text-red-200">
                <p className="font-bold">Error Processing Request</p>
                <p>{error}</p>
              </div>
            </div>
          )}

          {history.length > 0 && (
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Recent Creations</label>
              <div className="grid grid-cols-2 gap-3">
                {history.map(item => (
                  <div 
                    key={item.id} 
                    className="group relative aspect-square glass rounded-xl overflow-hidden border border-slate-800 cursor-pointer"
                    onClick={() => setImageState(prev => ({ ...prev, edited: item.resultUrl }))}
                  >
                    <img src={item.resultUrl} alt="History" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center p-2 transition-opacity">
                       <p className="text-[10px] text-white line-clamp-2 text-center font-medium">{item.prompt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Visualizer */}
        <div className="lg:col-span-8 space-y-6 order-1 lg:order-2">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-50 tracking-tight">Studio Workspace</h2>
              <p className="text-sm text-slate-400">Transform pixels with Gemini 2.5 Flash Image technology.</p>
            </div>
            {imageState.original && (
               <button 
                 onClick={resetAll}
                 className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-400 hover:text-white hover:border-slate-700 transition-all"
               >
                 Clear Workspace
               </button>
            )}
          </div>

          <ImageComparison 
            original={imageState.original}
            edited={imageState.edited}
            isLoading={isProcessing}
          />

          {imageState.edited && !isProcessing && (
            <div className="flex justify-end gap-3 pt-4">
               <a 
                 href={imageState.edited} 
                 download="upel-labs-edit.png"
                 className="flex items-center gap-2 bg-slate-100 hover:bg-white text-slate-900 px-6 py-2.5 rounded-xl text-sm font-bold transition-all"
               >
                 <i className="fa-solid fa-download"></i>
                 Download Result
               </a>
            </div>
          )}
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 py-4 glass border-t border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">© 2024 UPEL LABS • Powered by Google Gemini</p>
          <div className="flex gap-4 text-slate-500 text-xs">
            <i className="fa-brands fa-github cursor-pointer hover:text-white transition-colors"></i>
            <i className="fa-brands fa-twitter cursor-pointer hover:text-white transition-colors"></i>
            <i className="fa-brands fa-discord cursor-pointer hover:text-white transition-colors"></i>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
