import React from 'react';
import { useMatch } from '../store/MatchContext';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

export default function ScorecardSummary() {
  const { state } = useMatch();
  
  const calculateTotal = (playerId) => {
    let total = 0;
    for (let hole = 1; hole <= state.course.holes; hole++) {
      total += state.scores[hole]?.[playerId] || 0;
    }
    return total;
  };

  const getRelativeTotal = (totalScore) => {
    const totalPar = state.course.holes * 4; // Assuming par 4 per hole for simplicity
    const relative = totalScore - totalPar;
    if (relative === 0) return 'E';
    return relative > 0 ? `+${relative}` : `${relative}`;
  };

  // Generate an array of hole numbers
  const holesArray = Array.from({ length: state.course.holes }, (_, i) => i + 1);

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen pb-32">
      <TopAppBar title="Scorecard" subtitle={state.course.name} />

      <main className="pt-24 px-6 max-w-4xl mx-auto">
        <section className="mb-12">
          <h1 className="font-headline text-5xl font-bold text-primary tracking-tighter mb-2">Results</h1>
          <p className="text-on-surface-variant font-medium text-lg leading-tight">Total scores for {state.course.holes} holes.</p>
        </section>

        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high text-on-surface-variant font-label text-xs uppercase tracking-wider">
                  <th className="p-4 font-bold border-b border-outline-variant/20 min-w-[150px] sticky left-0 bg-surface-container-high z-10">Player</th>
                  <th className="p-4 font-bold border-b border-outline-variant/20 text-center min-w-[80px]">Total</th>
                  <th className="p-4 font-bold border-b border-outline-variant/20 text-center min-w-[60px]">To Par</th>
                  {holesArray.map(h => (
                    <th key={h} className="p-4 font-bold border-b border-outline-variant/20 text-center min-w-[50px]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {state.players.map((player) => {
                  const total = calculateTotal(player.id);
                  const isOwner = player.isOwner;
                  return (
                    <tr key={player.id} className="hover:bg-surface-container-low transition-colors">
                      <td className={`p-4 border-b border-outline-variant/10 font-bold sticky left-0 bg-surface-container-lowest z-10 ${isOwner ? 'text-primary' : 'text-on-surface'}`}>
                        {player.name}
                      </td>
                      <td className="p-4 border-b border-outline-variant/10 text-center font-headline font-bold text-lg">
                        {total || '-'}
                      </td>
                      <td className="p-4 border-b border-outline-variant/10 text-center font-bold">
                        {total > 0 ? getRelativeTotal(total) : '-'}
                      </td>
                      {holesArray.map(h => (
                        <td key={h} className="p-4 border-b border-outline-variant/10 text-center font-medium">
                          {state.scores[h]?.[player.id] || '-'}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}
