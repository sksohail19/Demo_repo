import React, { useState } from 'react';
import { Trophy, Medal, Star, Calendar, User, Search, Filter, Award } from 'lucide-react';

const AchievementsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const achievements = [
    {
      id: 1,
      title: 'International Champion 2024',
      recipient: 'Zhang Wei',
      category: 'tournament',
      type: 'gold',
      date: '2024-12-15',
      event: 'International Championship',
      description: 'Won the prestigious International Championship defeating top players from around the world.',
      points: 500,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=150&h=150&fit=crop'
    },
    {
      id: 2,
      title: 'Best Youth Coach Award',
      recipient: 'Emma Wilson',
      category: 'recognition',
      type: 'award',
      date: '2024-11-30',
      event: 'Annual Awards Ceremony',
      description: 'Recognized for outstanding contribution to youth development in table tennis.',
      points: 300,
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=150&h=150&fit=crop'
    },
    {
      id: 3,
      title: 'Regional Championship Silver',
      recipient: 'Park Min-jun',
      category: 'tournament',
      type: 'silver',
      date: '2024-10-20',
      event: 'Asian Regional Championship',
      description: 'Secured second place in highly competitive regional championship.',
      points: 350,
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop'
    },
    {
      id: 4,
      title: 'Technical Innovation Award',
      recipient: 'Dr. Sarah Johnson',
      category: 'innovation',
      type: 'award',
      date: '2024-09-15',
      event: 'Technical Conference',
      description: 'Awarded for developing innovative training methodologies and techniques.',
      points: 250,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop'
    },
    {
      id: 5,
      title: 'Youth Tournament Gold',
      recipient: 'Sofia Rodriguez',
      category: 'youth',
      type: 'gold',
      date: '2024-08-25',
      event: 'World Youth Championship',
      description: 'Dominated the youth category with exceptional performance.',
      points: 400,
      image: 'https://images.pexels.com/photos/1181662/pexels-photo-1181662.jpeg?w=150&h=150&fit=crop'
    },
    {
      id: 6,
      title: 'Leadership Excellence Award',
      recipient: 'Roberto Silva',
      category: 'leadership',
      type: 'award',
      date: '2024-07-10',
      event: 'Leadership Summit',
      description: 'Recognized for exceptional leadership in regional coordination and development.',
      points: 275,
      image: 'https://images.pexels.com/photos/1181662/pexels-photo-1181662.jpeg?w=150&h=150&fit=crop'
    }
  ];

  const hallOfFame = [
    {
      name: 'Zhang Wei',
      achievements: 8,
      goldMedals: 5,
      totalPoints: 2100,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop'
    },
    {
      name: 'Park Min-jun',
      achievements: 6,
      goldMedals: 3,
      totalPoints: 1850,
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=100&h=100&fit=crop'
    },
    {
      name: 'Emma Wilson',
      achievements: 5,
      goldMedals: 2,
      totalPoints: 1400,
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=100&h=100&fit=crop'
    }
  ];

  const filteredAchievements = achievements.filter(achievement => {
    const matchesSearch = achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         achievement.recipient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || achievement.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'gold': return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 'silver': return <Medal className="h-6 w-6 text-gray-400" />;
      case 'bronze': return <Medal className="h-6 w-6 text-orange-600" />;
      case 'award': return <Award className="h-6 w-6 text-blue-500" />;
      default: return <Star className="h-6 w-6 text-gray-500" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'gold': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'silver': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'bronze': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'award': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Members Achievements</h1>
          <p className="text-gray-600">Celebrating excellence and recognizing outstanding contributions to ITFT</p>
        </div>

        {/* Hall of Fame */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Star className="h-6 w-6 text-yellow-500" />
            Hall of Fame
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hallOfFame.map((member, index) => (
              <div key={member.name} className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 text-center border border-yellow-200">
                <div className="relative mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover"
                  />
                  <div className="absolute -top-2 -right-2 bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                    #{index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{member.name}</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-white rounded-lg p-2">
                    <div className="text-lg font-bold text-yellow-600">{member.achievements}</div>
                    <div className="text-gray-600">Achievements</div>
                  </div>
                  <div className="bg-white rounded-lg p-2">
                    <div className="text-lg font-bold text-yellow-600">{member.goldMedals}</div>
                    <div className="text-gray-600">Gold Medals</div>
                  </div>
                </div>
                <div className="mt-3 bg-white rounded-lg p-2">
                  <div className="text-xl font-bold text-blue-600">{member.totalPoints}</div>
                  <div className="text-gray-600 text-sm">Total Points</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search achievements or recipients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="tournament">Tournament Wins</option>
                <option value="recognition">Recognition Awards</option>
                <option value="innovation">Innovation Awards</option>
                <option value="leadership">Leadership Awards</option>
                <option value="youth">Youth Achievements</option>
              </select>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {filteredAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getTypeIcon(achievement.type)}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(achievement.type)}`}>
                      {achievement.type.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(achievement.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2">{achievement.title}</h3>
                
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={achievement.image}
                    alt={achievement.recipient}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-1 text-gray-900 font-medium">
                      <User className="h-4 w-4" />
                      {achievement.recipient}
                    </div>
                    <div className="text-sm text-gray-600">{achievement.event}</div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{achievement.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500 capitalize">
                    Category: {achievement.category}
                  </div>
                  <div className="flex items-center gap-1 text-blue-600 font-semibold">
                    <Star className="h-4 w-4" />
                    {achievement.points} pts
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Statistics */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Achievement Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">147</div>
              <div className="text-purple-100">Total Achievements</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">52</div>
              <div className="text-purple-100">Gold Medals</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">38</div>
              <div className="text-purple-100">Silver Medals</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">29</div>
              <div className="text-purple-100">Bronze Medals</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">28</div>
              <div className="text-purple-100">Special Awards</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsPage;