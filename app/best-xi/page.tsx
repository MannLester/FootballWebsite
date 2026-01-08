'use client';

import { useState, useMemo } from 'react';

interface Player {
  position: string;
  name: string;
  team: string;
  rating: number;
  photo: string;
  goals: number;
  assists: number;
  apps: number;
}

export default function BestXI() {
  const [selectedFormation, setSelectedFormation] = useState('4-3-3');
  const [selectedPosition, setSelectedPosition] = useState('All');
  
  const formations = ['4-3-3', '4-4-2', '3-5-2', '4-2-3-1', '5-3-2'];
  const positions = ['All', 'GK', 'Defense', 'Midfield', 'Attack'];
  
  const allPlayers: Player[] = useMemo(() => [
    // Goalkeepers
    { position: "GK", name: "Alisson Becker", team: "Liverpool", rating: 94, photo: "🥅", goals: 0, assists: 1, apps: 28 },
    { position: "GK", name: "Ederson", team: "Manchester City", rating: 91, photo: "🥅", goals: 0, assists: 0, apps: 30 },
    
    // Defenders
    { position: "RB", name: "Trent Alexander-Arnold", team: "Liverpool", rating: 92, photo: "🛡️", goals: 3, assists: 12, apps: 26 },
    { position: "CB", name: "Virgil van Dijk", team: "Liverpool", rating: 95, photo: "🛡️", goals: 4, assists: 2, apps: 29 },
    { position: "CB", name: "Rúben Dias", team: "Manchester City", rating: 93, photo: "🛡️", goals: 2, assists: 1, apps: 27 },
    { position: "LB", name: "Andrew Robertson", team: "Liverpool", rating: 91, photo: "🛡️", goals: 1, assists: 8, apps: 25 },
    { position: "CB", name: "William Saliba", team: "Arsenal", rating: 89, photo: "🛡️", goals: 3, assists: 1, apps: 28 },
    
    // Midfielders
    { position: "CDM", name: "Rodri", team: "Manchester City", rating: 94, photo: "⚙️", goals: 8, assists: 4, apps: 31 },
    { position: "CM", name: "Kevin De Bruyne", team: "Manchester City", rating: 96, photo: "🎯", goals: 12, assists: 18, apps: 24 },
    { position: "CM", name: "Bruno Fernandes", team: "Manchester United", rating: 90, photo: "🎯", goals: 15, assists: 9, apps: 30 },
    { position: "CAM", name: "Martin Ødegaard", team: "Arsenal", rating: 88, photo: "🎯", goals: 9, assists: 11, apps: 27 },
    
    // Forwards
    { position: "RW", name: "Mohamed Salah", team: "Liverpool", rating: 95, photo: "⚡", goals: 19, assists: 14, apps: 29 },
    { position: "ST", name: "Erling Haaland", team: "Manchester City", rating: 97, photo: "⚽", goals: 27, assists: 5, apps: 28 },
    { position: "LW", name: "Son Heung-min", team: "Tottenham", rating: 92, photo: "⚡", goals: 16, assists: 8, apps: 26 },
    { position: "ST", name: "Harry Kane", team: "Bayern Munich", rating: 94, photo: "⚽", goals: 24, assists: 7, apps: 25 }
  ], []);
  
  const bestXI = useMemo(() => {
    const getFormationPlayers = (formation: string) => {
      switch (formation) {
        case '4-3-3':
          return {
            formation: "4-3-3",
            players: [
              allPlayers.find(p => p.name === "Alisson Becker")!,
              allPlayers.find(p => p.name === "Trent Alexander-Arnold")!,
              allPlayers.find(p => p.name === "Virgil van Dijk")!,
              allPlayers.find(p => p.name === "Rúben Dias")!,
              allPlayers.find(p => p.name === "Andrew Robertson")!,
              allPlayers.find(p => p.name === "Rodri")!,
              allPlayers.find(p => p.name === "Kevin De Bruyne")!,
              allPlayers.find(p => p.name === "Bruno Fernandes")!,
              allPlayers.find(p => p.name === "Mohamed Salah")!,
              allPlayers.find(p => p.name === "Erling Haaland")!,
              allPlayers.find(p => p.name === "Son Heung-min")!
            ]
          };
        case '4-4-2':
          return {
            formation: "4-4-2",
            players: [
              allPlayers.find(p => p.name === "Alisson Becker")!,
              allPlayers.find(p => p.name === "Trent Alexander-Arnold")!,
              allPlayers.find(p => p.name === "Virgil van Dijk")!,
              allPlayers.find(p => p.name === "Rúben Dias")!,
              allPlayers.find(p => p.name === "Andrew Robertson")!,
              allPlayers.find(p => p.name === "Mohamed Salah")!,
              allPlayers.find(p => p.name === "Kevin De Bruyne")!,
              allPlayers.find(p => p.name === "Bruno Fernandes")!,
              allPlayers.find(p => p.name === "Son Heung-min")!,
              allPlayers.find(p => p.name === "Erling Haaland")!,
              allPlayers.find(p => p.name === "Harry Kane")!
            ]
          };
        default:
          return {
            formation: selectedFormation,
            players: allPlayers.slice(0, 11)
          };
      }
    };
    return getFormationPlayers(selectedFormation);
  }, [selectedFormation, allPlayers]);
  
  const filteredPlayers = useMemo(() => {
    if (selectedPosition === 'All') return allPlayers;
    if (selectedPosition === 'Defense') return allPlayers.filter(p => ['RB', 'CB', 'LB'].includes(p.position));
    if (selectedPosition === 'Midfield') return allPlayers.filter(p => ['CDM', 'CM', 'CAM'].includes(p.position));
    if (selectedPosition === 'Attack') return allPlayers.filter(p => ['RW', 'ST', 'LW'].includes(p.position));
    return allPlayers.filter(p => p.position === selectedPosition);
  }, [selectedPosition, allPlayers]);

  const positionGroups = useMemo(() => ({
    "Goalkeeper": bestXI.players.filter(p => p.position === "GK"),
    "Defense": bestXI.players.filter(p => ["RB", "CB", "LB"].includes(p.position)),
    "Midfield": bestXI.players.filter(p => ["CDM", "CM", "CAM"].includes(p.position)),
    "Attack": bestXI.players.filter(p => ["RW", "ST", "LW"].includes(p.position))
  }), [bestXI.players]);

  const getPositionColor = (position: string): string => {
    if (position === "GK") return "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700";
    if (["RB", "CB", "LB"].includes(position)) return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700";
    if (["CDM", "CM", "CAM"].includes(position)) return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700";
    if (["RW", "ST", "LW"].includes(position)) return "bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700";
    return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600";
  };

  const getRatingColor = (rating: number): string => {
    if (rating >= 95) return "text-purple-600 dark:text-purple-400";
    if (rating >= 90) return "text-green-600 dark:text-green-400";
    if (rating >= 85) return "text-blue-600 dark:text-blue-400";
    return "text-gray-600 dark:text-gray-400";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Best XI Formation</h1>
          <p className="text-gray-600 dark:text-gray-300">Top performing players based on current season statistics</p>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="formation" className="text-sm font-medium text-gray-700 dark:text-gray-300">Formation:</label>
              <select 
                id="formation"
                value={selectedFormation} 
                onChange={(e) => setSelectedFormation(e.target.value)}
                className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border border-green-200 dark:border-green-700 focus:ring-2 focus:ring-green-500"
              >
                {formations.map(formation => (
                  <option key={formation} value={formation}>{formation}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="position" className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter by Position:</label>
              <select 
                id="position"
                value={selectedPosition} 
                onChange={(e) => setSelectedPosition(e.target.value)}
                className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-700 focus:ring-2 focus:ring-blue-500"
              >
                {positions.map(position => (
                  <option key={position} value={position}>{position}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Formation Visualization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 mb-8">
          <div className="bg-green-100 dark:bg-green-900 rounded-lg p-8 relative" style={{backgroundImage: "linear-gradient(90deg, transparent 24%, rgba(255,255,255,0.3) 25%, rgba(255,255,255,0.3) 26%, transparent 27%, transparent 74%, rgba(255,255,255,0.3) 75%, rgba(255,255,255,0.3) 76%, transparent 77%, transparent), linear-gradient(rgba(255,255,255,0.3) 50%, transparent 50%)"}}>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">Field Formation</h2>
            
            {/* Goalkeeper */}
            <div className="flex justify-center mb-8">
              {positionGroups["Goalkeeper"].map((player) => (
                <div key={player.name} className="text-center mx-2">
                  <div className="w-16 h-16 bg-yellow-200 rounded-full flex items-center justify-center text-2xl mb-2 shadow-md">
                    {player.photo}
                  </div>
                  <div className="text-xs font-medium text-gray-900 dark:text-white">{player.name.split(' ').pop()}</div>
                  <div className={`text-xs font-bold ${getRatingColor(player.rating)}`}>{player.rating}</div>
                </div>
              ))}
            </div>

            {/* Defense */}
            <div className="flex justify-center space-x-8 mb-8">
              {positionGroups["Defense"].map((player) => (
                <div key={player.name} className="text-center">
                  <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center text-2xl mb-2 shadow-md">
                    {player.photo}
                  </div>
                  <div className="text-xs font-medium text-gray-900 dark:text-white">{player.name.split(' ').pop()}</div>
                  <div className={`text-xs font-bold ${getRatingColor(player.rating)}`}>{player.rating}</div>
                </div>
              ))}
            </div>

            {/* Midfield */}
            <div className="flex justify-center space-x-12 mb-8">
              {positionGroups["Midfield"].map((player) => (
                <div key={player.name} className="text-center">
                  <div className="w-16 h-16 bg-green-200 rounded-full flex items-center justify-center text-2xl mb-2 shadow-md">
                    {player.photo}
                  </div>
                  <div className="text-xs font-medium text-gray-900 dark:text-white">{player.name.split(' ').pop()}</div>
                  <div className={`text-xs font-bold ${getRatingColor(player.rating)}`}>{player.rating}</div>
                </div>
              ))}
            </div>

            {/* Attack */}
            <div className="flex justify-center space-x-12">
              {positionGroups["Attack"].map((player) => (
                <div key={player.name} className="text-center">
                  <div className="w-16 h-16 bg-red-200 rounded-full flex items-center justify-center text-2xl mb-2 shadow-md">
                    {player.photo}
                  </div>
                  <div className="text-xs font-medium text-gray-900 dark:text-white">{player.name.split(' ').pop()}</div>
                  <div className={`text-xs font-bold ${getRatingColor(player.rating)}`}>{player.rating}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Player Cards */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            {selectedPosition === 'All' ? 'All Players' : `${selectedPosition} Players`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlayers.map((player) => (
              <div key={player.name} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPositionColor(player.position)}`}>
                    {player.position}
                  </span>
                  <div className={`text-xl font-bold ${getRatingColor(player.rating)}`}>
                    {player.rating}
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl mb-3">{player.photo}</div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">{player.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{player.team}</p>
                  
                  {/* Stats */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Goals:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{player.goals}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Assists:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{player.assists}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Apps:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{player.apps}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Team Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">94.2</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Average Rating</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">£850M</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Total Market Value</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">6</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Different Teams</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">27.3</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Average Age</div>
            </div>
          </div>
        </div>

        {/* Methodology */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Selection Methodology</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Key Metrics Analyzed</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-center"><span className="text-green-500 mr-2">•</span>Match performance ratings</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">•</span>Goals and assists contribution</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">•</span>Defensive actions and cleansheets</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">•</span>Pass accuracy and key passes</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">•</span>Consistency across matches</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Sources</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-center"><span className="text-blue-500 mr-2">•</span>Official Premier League statistics</li>
                <li className="flex items-center"><span className="text-blue-500 mr-2">•</span>Advanced performance metrics</li>
                <li className="flex items-center"><span className="text-blue-500 mr-2">•</span>Player fitness and availability</li>
                <li className="flex items-center"><span className="text-blue-500 mr-2">•</span>Expert analysis and ratings</li>
                <li className="flex items-center"><span className="text-blue-500 mr-2">•</span>Recent form and momentum</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}