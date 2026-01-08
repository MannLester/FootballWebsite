'use client';

import { useState } from 'react';

interface PredictionResult {
  team1: string;
  team2: string;
  winner: string;
  confidence: number;
  score: string;
  keyFactors: string[];
}

export default function Prediction() {
  const [team1, setTeam1] = useState('');
  const [team2, setTeam2] = useState('');
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  const teams = [
    'Arsenal', 'Chelsea', 'Liverpool', 'Manchester City', 'Manchester United',
    'Tottenham', 'Newcastle', 'Brighton', 'West Ham', 'Aston Villa',
    'Crystal Palace', 'Fulham', 'Brentford', 'Wolves', 'Everton',
    'Leicester City', 'Southampton', 'Leeds United', 'Burnley', 'Norwich'
  ];

  const handlePredict = () => {
    if (team1 && team2 && team1 !== team2) {
      // Mock prediction result
      const mockPrediction = {
        team1: team1,
        team2: team2,
        winner: Math.random() > 0.5 ? team1 : team2,
        confidence: Math.round(Math.random() * 20 + 60), // 60-80%
        score: `${Math.floor(Math.random() * 4)} - ${Math.floor(Math.random() * 4)}`,
        keyFactors: [
          'Recent form analysis',
          'Head-to-head record',
          'Player availability',
          'Home advantage'
        ]
      };
      setPrediction(mockPrediction);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Team vs Team Prediction</h1>
          <p className="text-gray-600 dark:text-gray-300">Select two teams to get AI-powered match predictions</p>
        </div>

        {/* Team Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Team 1 */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Team 1</h3>
              <select
                value={team1}
                onChange={(e) => setTeam1(e.target.value)}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Select Team 1</option>
                {teams.map(team => (
                  <option key={team} value={team} disabled={team === team2}>
                    {team}
                  </option>
                ))}
              </select>
              {team1 && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl mb-2">🛡️</div>
                  <div className="font-medium text-green-800">{team1}</div>
                </div>
              )}
            </div>

            {/* VS */}
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-400 dark:text-gray-500 mb-4">VS</div>
              <button
                onClick={handlePredict}
                disabled={!team1 || !team2 || team1 === team2}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed font-medium"
              >
                Predict Result
              </button>
            </div>

            {/* Team 2 */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Team 2</h3>
              <select
                value={team2}
                onChange={(e) => setTeam2(e.target.value)}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Select Team 2</option>
                {teams.map(team => (
                  <option key={team} value={team} disabled={team === team1}>
                    {team}
                  </option>
                ))}
              </select>
              {team2 && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl mb-2">⚽</div>
                  <div className="font-medium text-blue-800">{team2}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Prediction Results */}
        {prediction && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Prediction Result</h2>
              <div className="text-lg text-gray-600 dark:text-gray-300">
                {prediction.team1} vs {prediction.team2}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Winner */}
              <div className="bg-green-50 rounded-lg p-6 text-center">
                <div className="text-3xl mb-3">🏆</div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Predicted Winner</h3>
                <p className="text-2xl font-bold text-green-900">{prediction.winner}</p>
              </div>

              {/* Confidence */}
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Confidence</h3>
                <p className="text-2xl font-bold text-blue-900">{prediction.confidence}%</p>
              </div>

              {/* Score */}
              <div className="bg-purple-50 rounded-lg p-6 text-center">
                <div className="text-3xl mb-3">⚽</div>
                <h3 className="text-lg font-semibold text-purple-800 mb-2">Predicted Score</h3>
                <p className="text-2xl font-bold text-purple-900">{prediction.score}</p>
              </div>
            </div>

            {/* Key Factors */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Key Prediction Factors</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prediction.keyFactors.map((factor: string, index: number) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="text-green-500 mr-3">✓</div>
                    <span className="text-gray-700 dark:text-gray-200">{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> This is a demonstration prediction. In production, this would use actual AI models 
                trained on real football data including team statistics, player performance, historical matches, and more.
              </p>
            </div>
          </div>
        )}

        {/* How it Works */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">How Our AI Prediction Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Data Collection</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Gather team statistics, player data, and historical performance</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Analysis</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Machine learning models analyze patterns and trends</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">⚖️</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Factor Weighting</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Consider form, injuries, head-to-head, and venue</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Prediction</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Generate probability-based predictions with confidence scores</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}