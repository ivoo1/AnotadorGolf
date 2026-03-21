import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useMatch } from '../store/MatchContext';

export default function BottomNavBar() {
  const { state } = useMatch();
  const location = useLocation();

  const getNavClass = (isActive) => {
    if (isActive) {
      return "flex flex-col items-center justify-center bg-emerald-900 text-white rounded-lg px-5 py-2 active:scale-90 transition-transform duration-150";
    }
    return "flex flex-col items-center justify-center text-emerald-900/40 px-5 py-2 active:scale-90 transition-transform duration-150 hover:text-emerald-900";
  };

  const isScoringActive = location.pathname.startsWith('/hole');

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-t border-emerald-900/5 dark:border-emerald-100/5 shadow-[0_-4px_24px_rgba(0,0,0,0.04)] z-50 rounded-t-xl">
      <NavLink 
        to="/scorecard" 
        className={({ isActive }) => getNavClass(isActive)}
      >
        <span className="material-symbols-outlined">leaderboard</span>
        <span className="font-['Plus_Jakarta_Sans'] font-medium text-[10px] uppercase tracking-widest mt-1">Scorecard</span>
      </NavLink>
      
      <NavLink 
        to={state.roundStarted ? `/hole/${state.currentHole}` : "/setup"} 
        className={() => getNavClass(isScoringActive)}
      >
        <span className="material-symbols-outlined">sports_golf</span>
        <span className="font-['Plus_Jakarta_Sans'] font-medium text-[10px] uppercase tracking-widest mt-1">Play</span>
      </NavLink>

      <NavLink 
        to="/players" 
        className={({ isActive }) => getNavClass(isActive)}
      >
        <span className="material-symbols-outlined">group</span>
        <span className="font-['Plus_Jakarta_Sans'] font-medium text-[10px] uppercase tracking-widest mt-1">Players</span>
      </NavLink>
    </nav>
  );
}
