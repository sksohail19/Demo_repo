import React, { useState } from 'react';
import { Search, Filter, Trophy, Medal, Award, TrendingUp } from 'lucide-react';

const ResultsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const results = [
    {
      id: 1,
      event: 'International Championship 2024',
      category: 'Singles',
      winner: 'Zhang Wei',
      runner_up: 'Park Min-jun',
      date: '2024-12-15',
      score: '4-2',
      prize: '$10,000',
      status: 'completed'
    },
    {
      id: 2,
      event: 'Regional Tournament',
      category: 'Doubles',
      winner: 'Team Alpha (Liu/Chen)',
      runner_up: 'Team Beta (Kim/Lee)',
      date: '2024-11-28',
      score: '4-1',
      prize: '$5,000',
      status: 'completed'
    },
    {
      id: 3,
      event: 'Youth Championship',
      category: 'U18',
      winner: 'Emma Johnson',
      runner_up: 'Sofia Rodriguez',
      date: '2024-12-01',
      score: '4-3',
      prize: '$2,500',
      status: 'completed'
    },
    {
      id: 4,
      event: 'Masters Cup',
      category: 'Veterans',
      winner: 'Robert Anderson',
      runner_up: 'Michael Brown',
      date: '2024-11-15',
      score: '4-2',
      prize: '$3,000',
      status: 'completed'
    }
  ];

  const rankings = [
    { rank: 1, name: 'Zhang Wei', country: 'China', points: 2850, change: '+2' },
    { rank: 2, name: 'Park Min-jun', country: 'South Korea', points: 2745, change: '-1' },
    { rank: 3, name: 'Emma Johnson', country: 'USA', points: 2690, change: '+3' },
    { rank: 4, name: 'Liu Ming', country: 'China', points: 2635, change: '0' },
    { rank: 5, name: 'Sofia Rodriguez', country: 'Spain', points: 2580, change: '+1' }
  ];

  const filteredResults = results.filter(result => {
    const matchesSearch = result.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.winner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || result.category.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getRankChange = (change: string) => {
    if (change.startsWith('+')) return 'text-green-600';
    if (change.startsWith('-')) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Results & Rankings</h1>
          <p className="text-gray-600">Comprehensive results tracking and player rankings</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search events or players..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="singles">Singles</option>
                <option value="doubles">Doubles</option>
                <option value="u18">U18</option>
                <option value="veterans">Veterans</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Results */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Recent Results
                </h2>
              </div>
              <div className="divide-y divide-gray-200">
                {filteredResults.map((result) => (
                  <div key={result.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{result.event}</h3>
                        <p className="text-gray-600">{result.category} • {new Date(result.date).toLocaleDateString()}</p>
                      </div>
                      <span className="mt-2 md:mt-0 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        {result.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-3">
                        <Medal className="h-5 w-5 text-yellow-500" />
                        <div>
                          <p className="font-medium text-gray-900">Winner</p>
                          <p className="text-gray-600">{result.winner}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Award className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="font-medium text-gray-900">Runner-up</p>
                          <p className="text-gray-600">{result.runner_up}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-medium text-gray-900">Score: {result.score}</p>
                        <p className="text-green-600 font-semibold">{result.prize}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rankings Sidebar */}
          <div className="space-y-8">
            {/* Current Rankings */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  Current Rankings
                </h2>
              </div>
              <div className="p-6 space-y-4">
                {rankings.map((player) => (
                  <div key={player.rank} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm">
                        {player.rank}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{player.name}</p>
                        <p className="text-sm text-gray-600">{player.country}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{player.points}</p>
                      <p className={`text-sm ${getRankChange(player.change)}`}>
                        {player.change !== '0' ? player.change : '—'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Performance Metrics</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Matches</span>
                  <span className="font-semibold">247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Win Rate</span>
                  <span className="font-semibold text-green-600">78%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Average Score</span>
                  <span className="font-semibold">3.8 - 2.1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Tournaments Won</span>
                  <span className="font-semibold text-yellow-600">12</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">147</div>
              <div className="text-blue-100">Total Events</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">892</div>
              <div className="text-blue-100">Matches Played</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">356</div>
              <div className="text-blue-100">Active Players</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">$125K</div>
              <div className="text-blue-100">Total Prize Money</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;