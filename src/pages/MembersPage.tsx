import React, { useState } from 'react';
import { Search, MapPin, Mail, Trophy, Star, Filter } from 'lucide-react';

const MembersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');

  const members = [
    {
      id: 1,
      name: 'Zhang Wei',
      role: 'Professional Player',
      country: 'China',
      email: 'zhang.wei@itft.org',
      achievements: 15,
      rating: 2850,
      joinDate: '2018-03-15',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=200&h=200&fit=crop',
      specialization: 'Singles',
      status: 'active'
    },
    {
      id: 2,
      name: 'Dr. Sarah Johnson',
      role: 'Technical Director',
      country: 'USA',
      email: 'sarah.johnson@itft.org',
      achievements: 8,
      rating: 2400,
      joinDate: '2019-07-20',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=200&h=200&fit=crop',
      specialization: 'Technical Development',
      status: 'active'
    },
    {
      id: 3,
      name: 'Park Min-jun',
      role: 'Professional Player',
      country: 'South Korea',
      email: 'park.minjun@itft.org',
      achievements: 12,
      rating: 2745,
      joinDate: '2017-11-08',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=200&h=200&fit=crop',
      specialization: 'Singles & Doubles',
      status: 'active'
    },
    {
      id: 4,
      name: 'Emma Wilson',
      role: 'Youth Coach',
      country: 'Australia',
      email: 'emma.wilson@itft.org',
      achievements: 6,
      rating: 2200,
      joinDate: '2020-02-14',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=200&h=200&fit=crop',
      specialization: 'Youth Development',
      status: 'active'
    },
    {
      id: 5,
      name: 'Roberto Silva',
      role: 'Regional Coordinator',
      country: 'Brazil',
      email: 'roberto.silva@itft.org',
      achievements: 10,
      rating: 2350,
      joinDate: '2016-09-30',
      image: 'https://images.pexels.com/photos/1181662/pexels-photo-1181662.jpeg?w=200&h=200&fit=crop',
      specialization: 'Regional Management',
      status: 'active'
    },
    {
      id: 6,
      name: 'Yuki Tanaka',
      role: 'Professional Player',
      country: 'Japan',
      email: 'yuki.tanaka@itft.org',
      achievements: 9,
      rating: 2520,
      joinDate: '2019-01-12',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=200&h=200&fit=crop',
      specialization: 'Doubles',
      status: 'active'
    }
  ];

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || member.role.toLowerCase().includes(selectedRole.toLowerCase());
    return matchesSearch && matchesRole;
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Professional Player': return 'bg-blue-100 text-blue-800';
      case 'Technical Director': return 'bg-purple-100 text-purple-800';
      case 'Youth Coach': return 'bg-green-100 text-green-800';
      case 'Regional Coordinator': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const leadership = [
    {
      name: 'President Chen Li',
      position: 'ITFT President',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=150&h=150&fit=crop',
      bio: 'Leading ITFT with 20+ years of experience in international table tennis development.'
    },
    {
      name: 'VP Maria Garcia',
      position: 'Vice President',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop',
      bio: 'Overseeing global operations and strategic partnerships across all regions.'
    },
    {
      name: 'Secretary James Smith',
      position: 'General Secretary',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop',
      bio: 'Managing organizational affairs and international communications.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ITFT Members</h1>
          <p className="text-gray-600">Meet our dedicated community of players, coaches, and administrators</p>
        </div>

        {/* Leadership Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 text-center">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{leader.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{leader.position}</p>
                  <p className="text-gray-600 text-sm">{leader.bio}</p>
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
                placeholder="Search members by name, country, or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Roles</option>
                <option value="player">Professional Player</option>
                <option value="director">Technical Director</option>
                <option value="coach">Youth Coach</option>
                <option value="coordinator">Regional Coordinator</option>
              </select>
            </div>
          </div>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                    {member.role}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{member.country}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{member.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    <span>{member.specialization}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center bg-blue-50 rounded-lg p-3">
                    <div className="text-lg font-bold text-blue-600">{member.rating}</div>
                    <div className="text-xs text-gray-600">Rating</div>
                  </div>
                  <div className="text-center bg-yellow-50 rounded-lg p-3">
                    <div className="text-lg font-bold text-yellow-600">{member.achievements}</div>
                    <div className="text-xs text-gray-600">Achievements</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500">
                    Member since {new Date(member.joinDate).getFullYear()}
                  </span>
                  <div className="flex items-center gap-1">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="text-xs text-gray-600">Active</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Member Statistics */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Member Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">356</div>
              <div className="text-gray-600">Total Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">45</div>
              <div className="text-gray-600">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">89</div>
              <div className="text-gray-600">Professional Players</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">127</div>
              <div className="text-gray-600">Coaches</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembersPage;