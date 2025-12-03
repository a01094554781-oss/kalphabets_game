import React, { useState, useCallback, useEffect, useRef } from 'react';
import { GameState, SyllableState, TargetWord, JamoType, Difficulty, Language, GameMode } from './types';
import { generateWordChallenge, getEncouragement } from './services/geminiService';
import JamoSelector from './components/JamoSelector';
import Oven from './components/Oven';
import { ChefHat, RefreshCw, Trophy, BookOpen, BarChart3, ArrowLeft, Clock, Globe, Zap, Frown } from 'lucide-react';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [targetWord, setTargetWord] = useState<TargetWord | null>(null);
  const [bakedCookies, setBakedCookies] = useState<string[]>([]);
  const [currentSyllable, setCurrentSyllable] = useState<SyllableState>({ initial: null, medial: null, final: null });
  const [activeTab, setActiveTab] = useState<JamoType>('initial');
  const [feedback, setFeedback] = useState<string>("");
  const [loading, setLoading] = useState(false);
  
  // New States
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [language, setLanguage] = useState<Language>('en');
  const [gameMode, setGameMode] = useState<GameMode>('relaxed');
  const [timeLeft, setTimeLeft] = useState<number>(60);

  const timerRef = useRef<number | null>(null);

  // Translation helper
  const t = (key: keyof typeof TRANSLATIONS.en) => TRANSLATIONS[language][key];

  // Timer Logic
  useEffect(() => {
    if (gameState === GameState.PLAYING && gameMode === 'blitz') {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameState(GameState.FAILURE);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, gameMode]);

  // Initialize game
  const startGame = useCallback(async () => {
    setLoading(true);
    setGameState(GameState.LOADING);
    setBakedCookies([]);
    setCurrentSyllable({ initial: null, medial: null, final: null });
    setActiveTab('initial');
    setFeedback("");
    setTimeLeft(60); // Reset timer for blitz
    
    try {
      const word = await generateWordChallenge(difficulty, language);
      setTargetWord(word);
      setGameState(GameState.PLAYING);
    } catch (error) {
      console.error("Failed to start game", error);
      // Fallback
      setTargetWord({ korean: "한글", meaning: "Hangeul", pronunciation: "Han-geul", hint: "The Korean Alphabet" });
      setGameState(GameState.PLAYING);
    } finally {
      setLoading(false);
    }
  }, [difficulty, language]);

  const handleSelectJamo = (char: string, type: JamoType) => {
    setCurrentSyllable(prev => ({ ...prev, [type]: char }));
    if (type === 'initial') setActiveTab('medial');
    if (type === 'medial') setActiveTab('final');
  };

  const handleClearOven = () => {
    setCurrentSyllable({ initial: null, medial: null, final: null });
    setActiveTab('initial');
  };

  const handleBake = async (syllable: string) => {
    const newCookies = [...bakedCookies, syllable];
    setBakedCookies(newCookies);
    handleClearOven();

    if (targetWord) {
      if (newCookies.join('') === targetWord.korean) {
        setGameState(GameState.SUCCESS);
        const praise = await getEncouragement(targetWord.korean, language);
        setFeedback(praise);
      } else if (newCookies.length >= targetWord.korean.length) {
          // Wrong word baked logic could go here, for now we just let them see the mismatch
      }
    }
  };

  const handleRestart = () => {
    setGameState(GameState.MENU);
    setTargetWord(null);
    setBakedCookies([]);
  };

  const canBake = !!(currentSyllable.initial && currentSyllable.medial);

  // --- MENU SCREEN ---
  if (gameState === GameState.MENU) {
    return (
      <div className="min-h-screen bg-cookie-light flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-pop-pink rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-pop-yellow rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-32 h-32 bg-pop-mint rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

        {/* Language Switcher */}
        <div className="absolute top-4 right-4 flex gap-2 z-10">
           <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm hover:bg-white transition-colors">
             <Globe className="w-4 h-4 text-pop-blue" />
             <select 
               value={language}
               onChange={(e) => setLanguage(e.target.value as Language)}
               className="bg-transparent text-sm font-bold text-gray-600 cursor-pointer focus:outline-none appearance-none pr-2"
             >
               <option value="en">English</option>
               <option value="ko">한국어</option>
               <option value="es">Español</option>
               <option value="ja">日本語</option>
             </select>
           </div>
        </div>

        <div className="mb-8 relative transform hover:scale-105 transition-transform duration-500 z-10">
          <div className="absolute -top-12 -right-12 animate-bounce-slow text-7xl filter drop-shadow-md">🍪</div>
          <h1 className="text-7xl font-korean font-bold text-pop-hotpink mb-2 drop-shadow-sm tracking-wide">{t('title')}</h1>
          <p className="text-2xl text-cookie-dark font-korean font-bold">{t('subtitle')}</p>
        </div>
        
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border-4 border-pop-mint relative overflow-hidden z-10">
            <div className="absolute top-0 left-0 w-full h-2 bg-pop-mint"></div>
            
            {/* Game Mode Selection */}
            <div className="mb-6">
               <div className="flex items-center justify-center gap-2 mb-3 text-pop-purple font-bold text-sm uppercase tracking-wide">
                  <Zap className="w-4 h-4" />
                  <span>{t('mode')}</span>
               </div>
               <div className="flex gap-2 p-1 bg-gray-50 rounded-xl border border-gray-100">
                  <button 
                    onClick={() => setGameMode('relaxed')}
                    className={`flex-1 py-3 rounded-lg flex flex-col items-center gap-1 transition-all ${gameMode === 'relaxed' ? 'bg-pop-blue text-white shadow-md' : 'text-gray-400 hover:bg-gray-100'}`}
                  >
                     <ChefHat className="w-5 h-5" />
                     <span className="text-xs font-bold">{t('relaxed')}</span>
                  </button>
                  <button 
                    onClick={() => setGameMode('blitz')}
                    className={`flex-1 py-3 rounded-lg flex flex-col items-center gap-1 transition-all ${gameMode === 'blitz' ? 'bg-pop-pink text-white shadow-md' : 'text-gray-400 hover:bg-gray-100'}`}
                  >
                     <Clock className="w-5 h-5" />
                     <span className="text-xs font-bold">{t('blitz')}</span>
                  </button>
               </div>
            </div>

            {/* Difficulty Selection */}
            <div className="mb-8">
              <div className="flex items-center justify-center gap-2 mb-3 text-pop-purple font-bold text-sm uppercase tracking-wide">
                <BarChart3 className="w-4 h-4" />
                <span>{t('difficulty')}</span>
              </div>
              <div className="flex gap-2 p-1 bg-gray-50 rounded-xl border border-gray-100">
                {(['easy', 'medium', 'hard'] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all capitalize
                      ${difficulty === level
                        ? 'bg-pop-yellow text-cookie-choco shadow-md'
                        : 'text-gray-400 hover:text-gray-600'
                      }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <p className="text-xs text-pop-hotpink mt-2 font-bold opacity-80 min-h-[1.2em]">
                {difficulty === 'easy' && t('hint_easy')}
                {difficulty === 'medium' && t('hint_medium')}
                {difficulty === 'hard' && t('hint_hard')}
              </p>
            </div>

            <button 
              onClick={startGame}
              className="w-full bg-pop-hotpink hover:bg-pink-500 text-white text-2xl font-korean font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl flex items-center justify-center gap-3 transition-all transform active:scale-95"
            >
              {t('start')}
            </button>
        </div>
      </div>
    );
  }

  // --- LOADING SCREEN ---
  if (gameState === GameState.LOADING) {
    return (
        <div className="min-h-screen bg-cookie-light flex flex-col items-center justify-center">
            <div className="animate-spin text-pop-pink mb-4">
                <RefreshCw className="w-16 h-16" />
            </div>
            <p className="text-2xl font-korean font-bold text-pop-purple animate-pulse">{t('loading')}</p>
        </div>
    );
  }

  // --- PLAYING / SUCCESS / FAILURE SCREEN ---
  return (
    <div className="min-h-screen bg-cookie-light flex flex-col items-center relative overflow-x-hidden">
      
      {/* Background Decor */}
      <div className="fixed top-10 -left-10 w-40 h-40 bg-pop-yellow rounded-full opacity-20 blur-3xl animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-10 -right-10 w-60 h-60 bg-pop-blue rounded-full opacity-20 blur-3xl animate-wiggle pointer-events-none"></div>

      {/* Sticky Header */}
      <header className="w-full px-4 py-3 flex justify-between items-center z-30 bg-white/60 backdrop-blur-md sticky top-0 border-b border-white/20 shadow-sm">
        <button 
            onClick={() => setGameState(GameState.MENU)}
            className="flex items-center gap-2 text-cookie-dark hover:text-pop-hotpink transition-colors bg-white/80 px-4 py-2 rounded-full shadow-sm hover:shadow-md"
        >
             <ArrowLeft className="w-5 h-5" />
             <span className="font-korean font-bold text-lg hidden sm:inline">{t('menu')}</span>
        </button>

        <div className="flex flex-col items-center">
            <span className="font-korean font-bold text-2xl text-pop-purple drop-shadow-sm tracking-wider">{t('title')}</span>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
               <span className="text-pop-hotpink">{difficulty}</span>
               <span>•</span>
               <span className="text-pop-blue">{gameMode === 'blitz' ? 'BLITZ' : 'RELAXED'}</span>
            </div>
        </div>
        
        {/* Timer Display */}
        <div className="w-24 flex justify-end">
           {gameMode === 'blitz' && (
             <div className={`flex items-center gap-1 font-mono font-bold text-xl px-3 py-1 rounded-lg bg-white/80 shadow-sm ${timeLeft < 10 ? 'text-red-500 animate-pulse ring-2 ring-red-200' : 'text-pop-blue'}`}>
               <Clock className="w-5 h-5" />
               {timeLeft}s
             </div>
           )}
        </div>
      </header>

      {/* Main Grid Layout - Items Center for vertical alignment */}
      <main className="w-full max-w-[1200px] p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 z-10 items-center">
        
        {/* Column 1: The Goal (3/12 cols) */}
        <section className="lg:col-span-3 flex flex-col gap-6 order-1 items-center">
             {/* Target Word Card */}
             {targetWord && (
                <div className="w-full bg-white rounded-3xl p-6 shadow-xl border-4 border-pop-blue relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-24 h-24 bg-pop-blue/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                   
                   <div className="relative">
                       <div className="flex justify-between items-start mb-2">
                           <div className="text-xs text-pop-blue uppercase tracking-wide font-bold flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-md">
                                <BookOpen className="w-3 h-3" /> {t('target')}
                           </div>
                           <div className="bg-pop-yellow/20 px-3 py-1 rounded-full text-cookie-dark text-xs font-bold border border-pop-yellow/30">
                              "{targetWord.hint}"
                           </div>
                       </div>
                       
                       <div className="mt-4 mb-2">
                           <div className="text-4xl lg:text-3xl xl:text-4xl font-bold text-gray-800 break-keep leading-none mb-2">{targetWord.meaning}</div>
                           <div className="text-pop-hotpink font-korean text-2xl font-medium">{targetWord.pronunciation}</div>
                       </div>
                   </div>
                </div>
            )}
        </section>

        {/* Column 2: The Workspace (9/12 cols) - Contains Tray, Oven, Keyboard */}
        <section className="lg:col-span-9 flex flex-col gap-4 order-2 items-center">
            
            {/* Cookie Tray (Progress) */}
            <div className="w-full bg-cookie-dough rounded-3xl p-4 shadow-inner border-4 border-[#e5c195] flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-4 border-b border-[#dcb88c] pb-2">
                    <h3 className="text-cookie-choco font-bold font-korean text-lg flex items-center gap-2">
                        <ChefHat className="w-5 h-5" /> {t('tray')}
                    </h3>
                </div>
                
                <div className="flex gap-2 flex-wrap justify-center w-full">
                    {targetWord?.korean.split('').map((char, index) => {
                        const baked = bakedCookies[index];
                        const isCorrect = baked === char;
                        const isFilled = !!baked;
                        
                        return (
                        <div key={index} className="relative group">
                            <div className={`w-14 h-14 rounded-full border-4 flex items-center justify-center transition-all duration-300 shadow-md
                                ${isFilled 
                                    ? (isCorrect ? 'border-pop-mint bg-white rotate-0' : 'border-pop-hotpink bg-pink-50 rotate-12') 
                                    : 'border-white/40 bg-white/10'}
                            `}>
                                {isFilled ? (
                                <span className={`text-2xl font-korean font-bold ${isCorrect ? 'text-pop-mint' : 'text-pop-hotpink'}`}>
                                    {baked}
                                </span>
                                ) : (
                                <span className="text-xl text-white/40 font-korean font-bold">{index + 1}</span>
                                )}
                            </div>
                        </div>
                        );
                    })}
                </div>
            </div>

            {/* Combined Oven and Keyboard Section - Centered */}
            <div className="flex flex-col md:flex-row gap-6 w-full justify-center items-center">
                 
                 {/* Oven (Left Side) */}
                 <div className="w-full max-w-sm bg-white/40 backdrop-blur-sm rounded-3xl p-2 border border-white/50 flex justify-center items-center">
                     <Oven 
                        currentSyllable={currentSyllable}
                        onBake={handleBake}
                        onClear={handleClearOven}
                        isValid={canBake}
                     />
                 </div>

                 {/* Keyboard (Right Side) */}
                 <div className="w-full max-w-md">
                     <JamoSelector 
                        activeTab={activeTab}
                        onSelect={handleSelectJamo}
                        onChangeTab={setActiveTab}
                        selectedInitial={currentSyllable.initial}
                        selectedMedial={currentSyllable.medial}
                        selectedFinal={currentSyllable.final}
                     />
                 </div>
            </div>
        </section>

      </main>

      {/* Success Modal */}
      {gameState === GameState.SUCCESS && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center transform scale-110 transition-transform border-4 border-pop-mint">
               <div className="inline-block p-4 bg-yellow-100 rounded-full mb-4 animate-bounce-slow">
                 <Trophy className="w-12 h-12 text-pop-yellow" />
               </div>
               <h2 className="text-4xl font-korean font-bold text-pop-purple mb-2">{t('success')}</h2>
               <div className="text-7xl mb-4 font-korean font-bold text-pop-hotpink drop-shadow-md py-4">{targetWord?.korean}</div>
               <p className="text-gray-600 mb-6 font-sans italic bg-gray-50 p-3 rounded-lg">"{feedback}"</p>
               
               <div className="flex flex-col gap-3">
                 <button 
                   onClick={startGame}
                   className="w-full bg-pop-mint hover:bg-green-300 text-teal-800 font-bold py-4 rounded-xl shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
                 >
                   <RefreshCw className="w-5 h-5" />
                   {t('next')}
                 </button>
                 <button 
                   onClick={handleRestart}
                   className="w-full bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold py-3 rounded-xl transition-colors"
                 >
                   {t('menu')}
                 </button>
               </div>
            </div>
         </div>
      )}

      {/* Failure Modal (Time Attack) */}
      {gameState === GameState.FAILURE && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center border-4 border-pop-hotpink">
               <div className="inline-block p-4 bg-red-100 rounded-full mb-4">
                 <Frown className="w-12 h-12 text-pop-hotpink" />
               </div>
               <h2 className="text-4xl font-korean font-bold text-gray-800 mb-2">{t('failure')}</h2>
               <p className="text-gray-500 mb-2">The word was:</p>
               <div className="text-5xl mb-6 font-korean font-bold text-pop-hotpink">{targetWord?.korean}</div>
               
               <div className="flex flex-col gap-3">
                 <button 
                   onClick={startGame}
                   className="w-full bg-pop-blue hover:bg-blue-400 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
                 >
                   <RefreshCw className="w-5 h-5" />
                   Try Again
                 </button>
                 <button 
                   onClick={handleRestart}
                   className="w-full bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold py-3 rounded-xl"
                 >
                   {t('menu')}
                 </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
};

export default App;