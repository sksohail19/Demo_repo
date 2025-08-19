import React, { useState } from 'react';
import { Calendar, Pin, Bell, ChevronRight, Filter, Search } from 'lucide-react';

const AnnouncementsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const announcements = [
    {
      id: 1,
      title: 'International Championship 2025 Registration Open',
      content: 'We are excited to announce that registration for the International Championship 2025 is now open. This prestigious tournament will take place in Tokyo, Japan from March 15-20, 2025.',
      category: 'tournaments',
      date: '2025-01-15',
      author: 'ITFT Administration',
      isPinned: true,
      priority: 'high'
    },
    {
      id: 2,
      title: 'New Technical Rules Update',
      content: 'The ITFT Technical Committee has approved several rule updates that will take effect from February 1, 2025. All members and coaches are advised to review the updated regulations.',
      category: 'rules',
      date: '2025-01-12',
      author: 'Technical Committee',
      isPinned: true,
      priority: 'high'
    },
    {
      id: 3,
      title: 'Youth Development Program Launch',
      content: 'We are launching a comprehensive youth development program aimed at nurturing young talent aged 12-16. The program includes training camps, mentorship, and competitive opportunities.',
      category: 'programs',
      date: '2025-01-10',
      author: 'Youth Development Team',
      isPinned: false,
      priority: 'medium'
    },
    {
      id: 4,
      title: 'Regional Training Camp Schedule',
      content: 'The schedule for regional training camps has been finalized. Camps will be held in Seoul (Feb 20-25), Singapore (Mar 1-6), and Hong Kong (Mar 10-15).',
      category: 'training',
      date: '2025-01-08',
      author: 'Training Department',
      isPinned: false,
      priority: 'medium'
    },
    {
      id: 5,
      title: 'Annual General Meeting Announcement',
      content: 'The Annual General Meeting will be held on April 15, 2025, via virtual conference. All members are invited to participate and contribute to important organizational decisions.',
      category: 'meetings',
      date: '2025-01-05',
      author: 'General Secretary',
      isPinned: false,
      priority: 'high'
    },
    {
      id: 6,
      title: 'New Partnership with Equipment Supplier',
      content: 'ITFT is pleased to announce a new partnership with leading equipment manufacturer. This collaboration will enhance training facilities and provide better equipment access for members.',
      category: 'partnerships',
      date: '2025-01-03',
      author: 'Partnership Team',
      isPinned: false,
      priority: 'low'
    }
  ];

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || announcement.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedAnnouncements = [...filteredAnnouncements].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'tournaments': return '🏆';
      case 'rules': return '📋';
      case 'programs': return '🎯';
      case 'training': return '🏋️';
      case 'meetings': return '👥';
      case 'partnerships': return '🤝';
      default: return '📢';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Announcements</h1>
          <p className="text-gray-600">Stay updated with the latest ITFT news, updates, and important information</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search announcements..."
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
                <option value="tournaments">Tournaments</option>
                <option value="rules">Rules & Regulations</option>
                <option value="programs">Programs</option>
                <option value="training">Training</option>
                <option value="meetings">Meetings</option>
                <option value="partnerships">Partnerships</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Announcements */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {sortedAnnouncements.map((announcement) => (
                <div
                  key={announcement.id}
                  className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ${
                    announcement.isPinned ? 'ring-2 ring-blue-200' : ''
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {announcement.isPinned && (
                          <Pin className="h-5 w-5 text-blue-600" />
                        )}
                        <span className="text-2xl">{getCategoryIcon(announcement.category)}</span>
                        <div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(announcement.priority)}`}>
                            {announcement.priority} priority
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(announcement.date).toLocaleDateString()}
                      </div>
                    </div>

                    <h2 className="text-xl font-semibold text-gray-900 mb-3">
                      {announcement.title}
                    </h2>

                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {announcement.content}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="text-sm text-gray-500">
                        By {announcement.author}
                      </div>
                      <button className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
                        Read More
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Bell className="h-5 w-5 text-blue-600" />
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Announcements</span>
                  <span className="font-semibold text-gray-900">42</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Month</span>
                  <span className="font-semibold text-blue-600">6</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pinned</span>
                  <span className="font-semibold text-yellow-600">2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">High Priority</span>
                  <span className="font-semibold text-red-600">3</span>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {[
                  { name: 'Tournaments', count: 8, icon: '🏆' },
                  { name: 'Rules', count: 5, icon: '📋' },
                  { name: 'Programs', count: 7, icon: '🎯' },
                  { name: 'Training', count: 6, icon: '🏋️' },
                  { name: 'Meetings', count: 4, icon: '👥' },
                  { name: 'Partnerships', count: 3, icon: '🤝' }
                ].map((category) => (
                  <div key={category.name} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <span>{category.icon}</span>
                      <span className="text-gray-700">{category.name}</span>
                    </div>
                    <span className="text-gray-500 text-sm">{category.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subscription */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
              <p className="text-blue-100 mb-4 text-sm">
                Subscribe to get instant notifications for important announcements.
              </p>
              <button className="w-full bg-white text-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementsPage;