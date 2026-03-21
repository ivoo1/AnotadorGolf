import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMatch } from '../store/MatchContext';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

export default function HoleScoring() {
  const { number } = useParams();
  const navigate = useNavigate();
  const currentHoleNum = parseInt(number, 10) || 1;
  const { state, setScore, setCurrentHole } = useMatch();
  
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [customScore, setCustomScore] = useState('');

  useEffect(() => {
    if (state.currentHole !== currentHoleNum) {
      setCurrentHole(currentHoleNum);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentHoleNum]);

  const activePlayer = state.players[currentPlayerIndex];
  
  // Par could be dynamic based on the course data, but we'll default to 4 for this UI implementation
  const holePar = 4; 
  
  const currentScore = state.scores[currentHoleNum]?.[activePlayer?.id] || null;

  const handleScore = (score) => {
    setScore(currentHoleNum, activePlayer.id, score);
  };

  const nextPlayer = () => {
    setCurrentPlayerIndex((prev) => (prev + 1) % state.players.length);
  };

  const goToNextHole = () => {
    if (currentHoleNum < state.course.holes) {
      setCurrentPlayerIndex(0); // Reset player for next hole
      navigate(`/hole/${currentHoleNum + 1}`);
    } else {
      navigate('/scorecard'); // End of round
    }
  };

  const goToPrevHole = () => {
    if (currentHoleNum > 1) {
      navigate(`/hole/${currentHoleNum - 1}`);
    }
  };

  const progressPercentage = (currentHoleNum / state.course.holes) * 100;

  if (!activePlayer) return null;

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen pb-32">
      <TopAppBar title={state.course.name} subtitle={`Hole ${currentHoleNum}`} />

      <main className="pt-24 px-6 max-w-2xl mx-auto">
        {/* Hole Progress Stepper */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="font-label text-[10px] uppercase tracking-wider text-stone-500">Current Hole</span>
              <h2 className="font-headline text-5xl font-bold text-primary -mt-1">Hole {currentHoleNum}</h2>
            </div>
            <div className="text-right">
              <span className="font-label text-[10px] uppercase tracking-wider text-stone-500">Par {holePar}</span>
              <p className="font-headline text-xl font-medium text-primary">384 YDS</p>
            </div>
          </div>
          <div className="h-1 bg-surface-container-highest rounded-full relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-primary" style={{ width: `${progressPercentage}%` }}></div>
            <div className="absolute top-0 h-full w-0.5 bg-primary-container shadow-sm" style={{ left: `${progressPercentage}%` }}></div>
          </div>
        </div>

        {/* Group Play Indicator */}
        <div className="mb-6 bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-headline font-bold">
              {activePlayer.name.charAt(0)}
            </div>
            <div>
              <p className="font-label text-[10px] uppercase tracking-wider text-emerald-700/70 leading-none mb-1">Currently Scoring</p>
              <h4 className="font-headline text-lg font-bold text-emerald-900 leading-none">{activePlayer.name}</h4>
            </div>
          </div>
          {state.players.length > 1 && (
            <button onClick={nextPlayer} className="text-emerald-700 flex items-center gap-1 active:scale-95 transition-all">
              <span className="font-label text-[10px] uppercase font-bold">Next Player</span>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          )}
        </div>

        {/* Score Input Section */}
        <section className="mb-10">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-headline text-xl font-bold tracking-tight">Select Score</h3>
            <span className="font-label text-[10px] uppercase tracking-wider text-primary font-bold bg-primary-fixed px-2 py-1 rounded">Relative to Par</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <ScoreButton label="Eagle" relativeScore={-2} score={holePar - 2} currentScore={currentScore} onSelect={handleScore} />
            <ScoreButton label="Birdie" relativeScore={-1} score={holePar - 1} currentScore={currentScore} onSelect={handleScore} />
            <ScoreButton label="Par" relativeScore={0} score={holePar} currentScore={currentScore} onSelect={handleScore} isPar />
            <ScoreButton label="Bogey" relativeScore={+1} score={holePar + 1} currentScore={currentScore} onSelect={handleScore} />
            <ScoreButton label="Double" relativeScore={+2} score={holePar + 2} currentScore={currentScore} onSelect={handleScore} />

            <div className="flex flex-col items-center justify-center aspect-square bg-surface-container-high p-4 rounded-xl shadow-sm border border-outline-variant/10">
              <span className="font-label text-[10px] uppercase tracking-widest mb-3 text-stone-500">Custom</span>
              <input 
                className="w-full text-center bg-surface-container-lowest border-none focus:ring-2 focus:ring-primary/20 rounded-lg py-3 font-headline text-2xl font-bold placeholder:text-stone-300" 
                placeholder={currentScore || "-"} 
                type="number"
                value={customScore}
                onChange={(e) => {
                  setCustomScore(e.target.value);
                  if (e.target.value) handleScore(parseInt(e.target.value, 10));
                }}
              />
            </div>
          </div>
        </section>

        {/* Stats Quick Look */}
        <section className="mb-10">
          <div className="bg-surface-container-low p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary">analytics</span>
              <h3 className="font-headline text-md font-bold">Hole Insights</h3>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="font-label text-[10px] uppercase tracking-wider text-stone-500 mb-1">Average Score</p>
                <p className="font-headline text-2xl font-bold">4.2</p>
              </div>
              <div>
                <p className="font-label text-[10px] uppercase tracking-wider text-stone-500 mb-1">Fairway Hit</p>
                <p className="font-headline text-2xl font-bold">68%</p>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Actions */}
        <div className="flex gap-4 mb-16">
          <button 
            onClick={goToPrevHole}
            disabled={currentHoleNum === 1}
            className="flex-1 h-16 rounded-xl bg-surface-container-high text-primary font-headline font-bold flex items-center justify-center gap-2 active:scale-95 transition-all outline-none disabled:opacity-50"
          >
            <span className="material-symbols-outlined">chevron_left</span>
            Previous
          </button>
          <button 
            onClick={goToNextHole}
            className="flex-[1.5] h-16 rounded-xl bg-primary text-on-primary font-headline font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
          >
            {currentHoleNum === state.course.holes ? 'Finish Round' : 'Next Hole'}
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}

function ScoreButton({ label, relativeScore, score, currentScore, onSelect, isPar }) {
  const isSelected = currentScore === score;
  const relSign = relativeScore > 0 ? '+' : '';
  const displayScore = relativeScore === 0 ? '0' : `${relSign}${relativeScore}`;

  if (isPar) {
    return (
      <button 
        onClick={() => onSelect(score)}
        className={`group flex flex-col items-center justify-center aspect-square p-6 rounded-xl transition-all active:translate-y-0.5 shadow-sm 
          ${isSelected ? 'bg-primary-container border-2 border-primary ring-2 ring-primary/20' : 'bg-primary hover:bg-primary-container'}`}
      >
        <span className="font-headline text-4xl font-bold text-on-primary">{displayScore}</span>
        <span className="font-label text-[10px] uppercase tracking-widest mt-2 text-on-primary/70">{label}</span>
      </button>
    );
  }

  return (
    <button 
      onClick={() => onSelect(score)}
      className={`group flex flex-col items-center justify-center aspect-square p-6 rounded-xl transition-all active:translate-y-0.5 shadow-sm 
        ${isSelected ? 'bg-primary-container border-2 border-primary ring-2 ring-primary/20' : 'bg-surface-container-lowest hover:bg-primary-container'}`}
    >
      <span className={`font-headline text-4xl font-bold ${isSelected ? 'text-on-primary-container' : 'text-primary'}`}>{displayScore}</span>
      <span className={`font-label text-[10px] uppercase tracking-widest mt-2 ${isSelected ? 'text-on-primary-container/80' : 'text-stone-500'}`}>{label}</span>
    </button>
  );
}
