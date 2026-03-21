import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatch } from '../store/MatchContext';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

export default function CourseSetup() {
  const { state, setCourseInfo, startRound } = useMatch();
  const navigate = useNavigate();
  
  const [courseName, setCourseName] = useState(state.course.name);
  const [holes, setHoles] = useState(state.course.holes);
  const [tee, setTee] = useState(state.course.tee);

  const handleStartRound = () => {
    setCourseInfo({ name: courseName, holes, tee });
    startRound();
    // Navigate to Hole 1
    navigate('/hole/1');
  };

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen pb-32">
      <TopAppBar title="The Clubhouse" subtitle="Setup" />
      
      <main className="pt-28 px-6 max-w-2xl mx-auto">
        <section className="mb-12">
          <span className="font-label text-xs font-bold tracking-[0.15em] text-primary uppercase mb-2 block">Clubhouse Entry</span>
          <h2 className="font-headline text-5xl font-bold text-on-surface leading-tight tracking-tighter">New Match</h2>
          <div className="mt-4 w-12 h-1 bg-primary rounded-full"></div>
        </section>

        <div className="space-y-10">
          <div className="space-y-3">
            <label className="font-label text-xs font-bold tracking-widest text-on-surface-variant uppercase ml-1">Course Name</label>
            <div className="relative">
              <input 
                className="w-full h-16 px-6 bg-surface-container-high border-none rounded-xl font-body text-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all placeholder:text-outline-variant text-on-surface font-medium" 
                placeholder="Enter course name..." 
                type="text" 
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="font-label text-xs font-bold tracking-widest text-on-surface-variant uppercase ml-1">Number of Holes</label>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setHoles(9)}
                className={`group relative h-24 flex flex-col items-center justify-center rounded-xl border-2 transition-all active:scale-[0.98] ${holes === 9 ? 'bg-surface-container-lowest border-primary-fixed shadow-sm' : 'bg-surface-container-low border-transparent hover:bg-surface-container-high'}`}
              >
                <span className={`font-headline text-3xl font-bold ${holes === 9 ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`}>9</span>
                <span className={`font-label text-[10px] font-bold tracking-widest uppercase ${holes === 9 ? 'text-primary' : 'text-outline'}`}>Front Nine</span>
                {holes === 9 && (
                  <div className="absolute top-2 right-2">
                    <span className="material-symbols-outlined text-primary text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  </div>
                )}
              </button>
              <button 
                onClick={() => setHoles(18)}
                className={`group relative h-24 flex flex-col items-center justify-center rounded-xl border-2 transition-all active:scale-[0.98] ${holes === 18 ? 'bg-surface-container-lowest border-primary-fixed shadow-sm' : 'bg-surface-container-low border-transparent hover:bg-surface-container-high'}`}
              >
                <span className={`font-headline text-3xl font-bold ${holes === 18 ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`}>18</span>
                <span className={`font-label text-[10px] font-bold tracking-widest uppercase ${holes === 18 ? 'text-primary' : 'text-outline'}`}>Full Round</span>
                {holes === 18 && (
                  <div className="absolute top-2 right-2">
                    <span className="material-symbols-outlined text-primary text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  </div>
                )}
              </button>
            </div>
          </div>

          <div className="p-6 bg-surface-container-low rounded-xl space-y-4">
            <div className="flex justify-between items-center">
              <label className="font-label text-xs font-bold tracking-widest text-on-surface-variant uppercase">Tee Box</label>
            </div>
            <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
              <button onClick={() => setTee('Black Tees')} className={`flex-shrink-0 w-12 h-12 rounded-lg bg-inverse-surface border-4 shadow-sm ${tee === 'Black Tees' ? 'ring-2 ring-primary border-white' : 'border-surface'}`}></button>
              <button onClick={() => setTee('Blue Tees')} className={`flex-shrink-0 w-12 h-12 rounded-lg bg-blue-700 border-4 shadow-sm ${tee === 'Blue Tees' ? 'ring-2 ring-primary border-white' : 'border-surface'}`}></button>
              <button onClick={() => setTee('White Tees')} className={`flex-shrink-0 w-12 h-12 rounded-lg bg-stone-100 border-4 shadow-sm ${tee === 'White Tees' ? 'ring-2 ring-primary border-stone-200' : 'border-surface'}`}></button>
              <button onClick={() => setTee('Red Tees')} className={`flex-shrink-0 w-12 h-12 rounded-lg bg-red-600 border-4 shadow-sm ${tee === 'Red Tees' ? 'ring-2 ring-primary border-white' : 'border-surface'}`}></button>
            </div>
            <p className="font-body text-sm text-on-surface-variant italic">{tee}</p>
          </div>

          <div className="pt-6">
            <button 
              onClick={handleStartRound}
              className="w-full h-16 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl font-headline text-xl font-bold tracking-tight shadow-xl shadow-primary/10 active:scale-[0.97] transition-all flex items-center justify-center gap-3"
            >
              Start Round
              <span className="material-symbols-outlined">sports_golf</span>
            </button>
            <p className="text-center mt-6 font-body text-sm text-outline">By starting, you agree to the course rules of etiquette.</p>
          </div>
        </div>
      </main>
      <BottomNavBar />
    </div>
  );
}
