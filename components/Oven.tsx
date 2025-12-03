import React from 'react';
import { SyllableState } from '../types';
import { composeHangeul } from '../utils/hangeul';
import { Sparkles, Cookie } from 'lucide-react';

interface OvenProps {
  currentSyllable: SyllableState;
  onBake: (syllable: string) => void;
  onClear: () => void;
  isValid: boolean;
}

const Oven: React.FC<OvenProps> = ({ currentSyllable, onBake, onClear, isValid }) => {
  const { initial, medial, final } = currentSyllable;
  
  // Preview
  const previewChar = (initial && medial) 
    ? composeHangeul(initial, medial, final || '')
    : '?';

  return (
    <div className="flex flex-col items-center justify-center p-4 w-full max-w-sm">
      {/* Mixing Bowl Visual - Reduced size from w-64 to w-40 */}
      <div className="relative w-40 h-40 rounded-full bg-white border-4 border-cookie-dough shadow-inner flex items-center justify-center mb-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-orange-50 rounded-full opacity-50"></div>
        
        {/* Ingredients floating - Compact layout */}
        <div className="relative z-10 flex flex-col items-center space-y-1">
          <div className="flex space-x-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-dashed ${initial ? 'bg-blue-100 border-blue-400 text-blue-800' : 'border-gray-300 text-gray-300'}`}>
              <span className="text-lg font-korean">{initial || '1'}</span>
            </div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-dashed ${medial ? 'bg-red-100 border-red-400 text-red-800' : 'border-gray-300 text-gray-300'}`}>
              <span className="text-lg font-korean">{medial || '2'}</span>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-dashed ${final ? 'bg-green-100 border-green-400 text-green-800' : 'border-gray-300 text-gray-300'}`}>
            <span className="text-lg font-korean">{final || '3'}</span>
          </div>

          <div className="mt-1 text-3xl font-korean text-cookie-choco font-bold animate-pulse">
            {previewChar !== '?' ? previewChar : '...'}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex space-x-2 w-full">
        <button 
          onClick={onClear}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-600 font-bold py-2 px-3 rounded-xl transition-colors font-sans text-sm"
        >
          Clear
        </button>
        <button 
          onClick={() => previewChar !== '?' && onBake(previewChar)}
          disabled={!isValid}
          className={`flex-[2] flex items-center justify-center space-x-1 font-bold py-2 px-3 rounded-xl transition-all shadow-md transform active:scale-95 font-sans text-sm
            ${isValid 
              ? 'bg-gradient-to-r from-orange-400 to-amber-500 text-white hover:from-orange-500 hover:to-amber-600 cursor-pointer' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-70'}`}
        >
          <Cookie className="w-4 h-4" />
          <span>Bake!</span>
          {isValid && <Sparkles className="w-4 h-4 animate-spin-slow" />}
        </button>
      </div>
    </div>
  );
};

export default Oven;