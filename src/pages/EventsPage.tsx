import React, { useState } from 'react';
import { Calendar, MapPin, Users, Plus, Edit, Trash2, Clock, Trophy } from 'lucide-react';

const EventsPage = () => {
  const [events] = useState([
    {
      id: 1,
      title: 'International Championship 2025',
      date: '2025-03-15',
      time: '09:00 AM',
      location: 'Tokyo, Japan',
      participants: 128,
      status: 'upcoming',
      description: 'Annual international table tennis championship featuring top players from around the world.',
      category: 'championship'
    },
    {
      id: 2,
      title: 'Regional Training Camp',
      date: '2025-02-20',
      time: '10:00 AM',
      location: 'Seoul, South Korea',
      participants: 45,
      status: 'upcoming',
      description: 'Intensive training program for aspiring regional champions.',
      category: 'training'
    },
    {
      id: 3,
      title: 'Youth Development Tournament',
      date: '2025-01-28',
      time: '02:00 PM',
      location: 'Singapore',
      participants: 89,
      status: 'completed',
      description: 'Tournament focused on nurturing young talent in table tennis.',
      category: 'youth'
    },
    {
      id: 4,
      title: 'Technical Workshop Series',
      date: '2025-04-10',
      time: '11:00 AM',
      location: 'Hong Kong',
      participants: 32,
      status: 'upcoming',
      description: 'Advanced technical training workshop for coaches and players.',
      category: 'workshop'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [isManageMode, setIsManageMode] = useState(false);

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true;
    return event.category === filter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'championship': return Trophy;
      case 'training': return Users;
      case 'youth': return Calendar;
      case 'workshop': return Clock;
      default: return Calendar;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Events Showcase</h1>
              <p className="text-gray-600">Discover and manage ITFT events, tournaments, and activities</p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <button
                onClick={() => setIsManageMode(!isManageMode)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Edit className="h-4 w-4" />
                {isManageMode ? 'View Mode' : 'Manage Mode'}
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Event
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['all', 'championship', 'training', 'youth', 'workshop'].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            const CategoryIcon = getCategoryIcon(event.category);
            return (
              <div
                key={event.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <CategoryIcon className="h-5 w-5 text-blue-600" />
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                    </div>
                    {isManageMode && (
                      <div className="flex gap-1">
                        <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{event.description}</p>

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{event.participants} participants</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500 uppercase tracking-wide">
                        {event.category}
                      </span>
                      <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Event Statistics */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Event Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">24</div>
              <div className="text-gray-600">Total Events</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">18</div>
              <div className="text-gray-600">Upcoming</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-600 mb-2">1,247</div>
              <div className="text-gray-600">Total Participants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">89%</div>
              <div className="text-gray-600">Completion Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;