import React from 'react';
import { INITIALS, MEDIALS, FINALS, JAMO_DISPLAY_MAP } from '../constants';
import { JamoType } from '../types';

interface JamoSelectorProps {
  activeTab: JamoType;
  onSelect: (char: string, type: JamoType) => void;
  onChangeTab: (tab: JamoType) => void;
  selectedInitial: string | null;
  selectedMedial: string | null;
  selectedFinal: string | null;
}

const JamoSelector: React.FC<JamoSelectorProps> = ({ 
  activeTab, 
  onSelect, 
  onChangeTab,
  selectedInitial,
  selectedMedial,
  selectedFinal
}) => {

  const getList = () => {
    switch (activeTab) {
      case 'initial': return INITIALS;
      case 'medial': return MEDIALS;
      case 'final': return FINALS.filter(f => f !== '');
      default: return [];
    }
  };

  const currentSelection = 
    activeTab === 'initial' ? selectedInitial :
    activeTab === 'medial' ? selectedMedial :
    selectedFinal;

  // Simple display labels
  const tabLabels = {
    initial: "1",
    medial: "2",
    final: "3"
  };

  return (
    <div className="flex flex-col w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border-b-8 border-pop-yellow">
      {/* Tabs */}
      <div className="flex bg-gray-100 p-1 gap-1">
        {(['initial', 'medial', 'final'] as JamoType[]).map((tab) => (
          <button
            key={tab}
            onClick={() => onChangeTab(tab)}
            className={`flex-1 py-3 text-lg font-korean font-bold transition-all duration-200 rounded-t-2xl rounded-b-lg
              ${activeTab === tab 
                ? 'bg-white text-pop-purple shadow-sm ring-1 ring-black/5' 
                : 'text-gray-400 hover:bg-gray-200 hover:text-gray-600'}`}
          >
            <span className="mr-1 text-sm opacity-50">{tabLabels[tab]}.</span>
            <span className="capitalize">{tab}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="p-4 grid grid-cols-5 gap-2 h-64 overflow-y-auto bg-cookie-light custom-scrollbar">
        {activeTab === 'final' && (
          <button
             onClick={() => onSelect('', 'final')}
             className={`aspect-square rounded-2xl flex items-center justify-center text-xl font-korean font-bold border-2 transition-all
              ${currentSelection === '' || currentSelection === null
                ? 'bg-pop-purple border-purple-400 text-white transform scale-105' 
                : 'bg-white border-purple-100 text-purple-300 hover:bg-purple-50 hover:border-purple-200'}`}
          >
            <span className="text-xs">Empty</span>
          </button>
        )}
        {getList().map((char) => (
          <button
            key={char}
            onClick={() => onSelect(char, activeTab)}
            className={`aspect-square rounded-2xl flex flex-col items-center justify-center font-korean font-bold border-2 transition-all
              ${currentSelection === char 
                ? 'bg-pop-hotpink border-pink-500 text-white transform scale-105 shadow-md' 
                : 'bg-white border-pink-100 text-cookie-choco hover:bg-pink-50 hover:border-pink-200'}`}
          >
            <span className="text-2xl">{char}</span>
            <span className="text-[10px] opacity-80 font-sans">{JAMO_DISPLAY_MAP[char]}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default JamoSelector;