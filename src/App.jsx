import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useMatch } from './store/MatchContext';
import CourseSetup from './screens/CourseSetup';
import ManagePlayers from './screens/ManagePlayers';
import HoleScoring from './screens/HoleScoring';
import ScorecardSummary from './screens/ScorecardSummary';

export default function App() {
  const { state } = useMatch();
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          state.roundStarted ? <Navigate to={`/hole/${state.currentHole}`} replace /> : <Navigate to="/setup" replace />
        } />
        <Route path="/setup" element={<CourseSetup />} />
        <Route path="/players" element={<ManagePlayers />} />
        <Route path="/hole/:number" element={<HoleScoring />} />
        <Route path="/scorecard" element={<ScorecardSummary />} />
      </Routes>
    </BrowserRouter>
  );
}
