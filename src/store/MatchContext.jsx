import React, { createContext, useContext, useState, useEffect } from 'react';

const MatchContext = createContext();

export function MatchProvider({ children }) {
  // Load from local storage or set defaults
  const loadState = () => {
    const saved = localStorage.getItem('clubhouse-match-state');
    if (saved) return JSON.parse(saved);
    return {
      course: {
        name: 'Pebble Beach Golf Links',
        holes: 18,
        tee: 'Blue Tees',
      },
      players: [
        { id: '1', name: 'Alex M.', hcp: '+2', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYJs19AdXVJMHp6FBkpbAj9xM22V2GSV-Q_apGjE6zVwecKYFzOk7xzF223LVXTTdDG0wHPhHAKZo2LfQpGgku1PzT0JaLjVM8_YqQ6N5FJ8VcX2dDdCpELiisZePD4pb8d_H1aGAycO8JVwDA8eHXjsXfTTfDCuiQQdmGiTm3qixJR5oL8DPt8tVB5Jm20LMUn7urTgw88zIdx8KHqz58A9XAlFRsSZsXO2otSCOW9j9CjIGpSLXGJyEiyT9W-noAXjekKmPgLE0', isOwner: true }
      ],
      scores: {}, // Format: { holeNumber: { playerId: score } }
      currentHole: 1,
      roundStarted: false,
    };
  };

  const [state, setState] = useState(loadState);

  // Save to local storage whenever state changes
  useEffect(() => {
    localStorage.setItem('clubhouse-match-state', JSON.stringify(state));
  }, [state]);

  const setCourseInfo = (info) => {
    setState(prev => ({ ...prev, course: { ...prev.course, ...info } }));
  };

  const addPlayer = (player) => {
    setState(prev => ({
      ...prev,
      players: [...prev.players, { ...player, id: Date.now().toString() }]
    }));
  };

  const removePlayer = (id) => {
    setState(prev => ({
      ...prev,
      players: prev.players.filter(p => p.id !== id)
    }));
  };

  const startRound = () => {
    setState(prev => ({ ...prev, roundStarted: true, currentHole: 1 }));
  };

  const setScore = (holeNumber, playerId, score) => {
    setState(prev => {
      const newScores = { ...prev.scores };
      if (!newScores[holeNumber]) {
        newScores[holeNumber] = {};
      }
      newScores[holeNumber] = { ...newScores[holeNumber], [playerId]: score };
      return { ...prev, scores: newScores };
    });
  };

  const nextHole = () => {
    setState(prev => {
      if (prev.currentHole < prev.course.holes) {
        return { ...prev, currentHole: prev.currentHole + 1 };
      }
      return prev;
    });
  };

  const prevHole = () => {
    setState(prev => {
      if (prev.currentHole > 1) {
        return { ...prev, currentHole: prev.currentHole - 1 };
      }
      return prev;
    });
  };

  const setCurrentHole = (holeNum) => {
    setState(prev => ({ ...prev, currentHole: holeNum }));
  };

  return (
    <MatchContext.Provider value={{
      state,
      setCourseInfo,
      addPlayer,
      removePlayer,
      startRound,
      setScore,
      nextHole,
      prevHole,
      setCurrentHole
    }}>
      {children}
    </MatchContext.Provider>
  );
}

export function useMatch() {
  return useContext(MatchContext);
}
