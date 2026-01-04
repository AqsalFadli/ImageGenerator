
import React from 'react';

interface ImageComparisonProps {
  original: string | null;
  edited: string | null;
  isLoading: boolean;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({ original, edited, isLoading }) => {
  if (!original) {
    return (
      <div className="w-full aspect-video rounded-2xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center gap-4 text-slate-500 bg-slate-900/50">
        <i className="fa-solid fa-image text-5xl opacity-20"></i>
        <p className="text-sm">Upload an image to start editing</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Original Source</p>
        <div className="relative group rounded-2xl overflow-hidden glass border border-slate-800 aspect-square md:aspect-auto h-[400px] flex items-center justify-center bg-slate-950">
          <img 
            src={original} 
            alt="Original" 
            className="max-w-full max-h-full object-contain"
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">AI Transformation</p>
        <div className="relative group rounded-2xl overflow-hidden glass border border-slate-800 aspect-square md:aspect-auto h-[400px] flex items-center justify-center bg-slate-950">
          {isLoading ? (
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
              <p className="text-slate-400 text-sm animate-pulse italic">Gemini is reimagining your image...</p>
            </div>
          ) : edited ? (
            <img 
              src={edited} 
              alt="Edited" 
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 text-slate-600">
              <i className="fa-solid fa-wand-magic-sparkles text-4xl"></i>
              <p className="text-sm">Waiting for prompt...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageComparison;
