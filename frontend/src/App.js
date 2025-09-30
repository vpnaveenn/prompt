import React from 'react';
import KeywordAnalysis from './components/KeywordAnalysis';
import CompetitorAnalysis from './components/CompetitorAnalysis';
import SeasonalTrends from './components/SeasonalTrends';
import './index.css'; // Using index.css for global styles

function App() {
  return (
    <div className="App">
      <h1>Google Jules: Print-on-Demand Market Research Tool</h1>
      <KeywordAnalysis />
      <CompetitorAnalysis />
      <SeasonalTrends />
    </div>
  );
}

export default App;