import React, { useState } from 'react';
import { useMatch } from '../store/MatchContext';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

export default function ManagePlayers() {
  const { state, addPlayer, removePlayer } = useMatch();
  const [newPlayerName, setNewPlayerName] = useState('');

  const handleAddPlayer = () => {
    if (newPlayerName.trim()) {
      addPlayer({
        name: newPlayerName.trim(),
        hcp: 'N/A',
        avatar: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png',
        isOwner: false
      });
      setNewPlayerName('');
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen pb-32">
      <TopAppBar title="The Clubhouse" subtitle="Manage Players" />

      <main className="pt-24 px-6 max-w-2xl mx-auto">
        <section className="mb-12">
          <h1 className="font-headline text-5xl font-bold text-primary tracking-tighter mb-2">Players</h1>
          <p className="text-on-surface-variant font-medium text-lg max-w-xs leading-tight">Managing the flight for today's championship round.</p>
        </section>

        <section className="mb-10">
          <div className="flex gap-4">
            <div className="relative flex-grow">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input 
                className="w-full h-14 pl-12 pr-4 bg-surface-container-high border-none rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all placeholder:text-outline" 
                placeholder="Find member..." 
                type="text"
                value={newPlayerName}
                onChange={(e) => setNewPlayerName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddPlayer()}
              />
            </div>
            <button 
              onClick={handleAddPlayer}
              className="bg-primary text-on-primary h-14 px-6 rounded-xl flex items-center justify-center gap-2 font-bold active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined">person_add</span>
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4">
          {state.players.map((player, index) => (
            <div 
              key={player.id} 
              className={player.isOwner 
                ? "bg-primary-container p-6 rounded-xl flex items-center justify-between group"
                : "bg-surface-container-lowest p-6 rounded-xl flex items-center justify-between hover:bg-surface-container transition-colors border border-outline-variant/10 shadow-sm"
              }
            >
              <div className="flex items-center gap-5">
                <div className="relative">
                  <img 
                    className={`w-16 h-16 rounded-xl object-cover ${player.isOwner ? 'ring-4 ring-on-primary-container/20' : 'bg-surface-container-high'}`}
                    alt={`Portrait of ${player.name}`} 
                    src={player.avatar}
                  />
                  {player.isOwner && (
                    <div className="absolute -bottom-1 -right-1 bg-primary text-on-primary rounded-full p-1 border-2 border-primary-container">
                      <span className="material-symbols-outlined text-xs" style={{fontVariationSettings: "'FILL' 1"}}>stars</span>
                    </div>
                  )}
                </div>
                <div>
                  {player.isOwner && <span className="block font-label text-[10px] uppercase tracking-[0.2em] text-on-primary-container/70 mb-1">Owner</span>}
                  <h3 className={`font-headline text-2xl font-bold ${player.isOwner ? 'text-white' : 'text-primary'}`}>{player.name}</h3>
                  <p className={`${player.isOwner ? 'text-on-primary-container/80' : 'text-on-surface-variant'} font-medium`}>{player.hcp} HCP</p>
                </div>
              </div>

              {player.isOwner ? (
                <div className="text-right">
                  <div className="text-on-primary-container/50 font-label text-[10px] uppercase tracking-widest mb-1">Rank</div>
                  <div className="font-headline text-3xl font-black text-white italic">#0{index + 1}</div>
                </div>
              ) : (
                <button onClick={() => removePlayer(player.id)} className="text-outline hover:text-error transition-colors p-2">
                  <span className="material-symbols-outlined">person_remove</span>
                </button>
              )}
            </div>
          ))}

          {state.players.length < 4 && (
            <div className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-center opacity-60 mt-4">
              <span className="material-symbols-outlined text-4xl mb-2 text-outline">group_add</span>
              <p className="font-medium text-on-surface-variant italic">Add another player to complete the flight (Max 4)</p>
            </div>
          )}
        </section>
      </main>
      
      <BottomNavBar />
    </div>
  );
}
