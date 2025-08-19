import React, { useState } from 'react';
import { Search, Filter, Play, Download, Heart, Share2, Calendar, MapPin } from 'lucide-react';

const GalleryPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const galleryItems = [
    {
      id: 1,
      type: 'image',
      title: 'International Championship Final',
      url: 'https://images.pexels.com/photos/3016433/pexels-photo-3016433.jpeg?w=500&h=300&fit=crop',
      category: 'tournaments',
      date: '2024-12-15',
      location: 'Tokyo, Japan',
      likes: 245,
      description: 'Thrilling final match between top players'
    },
    {
      id: 2,
      type: 'image',
      title: 'Youth Training Camp',
      url: 'https://images.pexels.com/photos/3016430/pexels-photo-3016430.jpeg?w=500&h=300&fit=crop',
      category: 'training',
      date: '2024-11-20',
      location: 'Seoul, South Korea',
      likes: 189,
      description: 'Young players developing their skills'
    },
    {
      id: 3,
      type: 'video',
      title: 'Championship Highlights',
      url: 'https://images.pexels.com/photos/3016745/pexels-photo-3016745.jpeg?w=500&h=300&fit=crop',
      category: 'tournaments',
      date: '2024-12-10',
      location: 'Tokyo, Japan',
      likes: 567,
      description: 'Best moments from the championship',
      duration: '3:45'
    },
    {
      id: 4,
      type: 'image',
      title: 'Technical Workshop',
      url: 'https://images.pexels.com/photos/3016432/pexels-photo-3016432.jpeg?w=500&h=300&fit=crop',
      category: 'workshops',
      date: '2024-11-15',
      location: 'Hong Kong',
      likes: 134,
      description: 'Coaches learning advanced techniques'
    },
    {
      id: 5,
      type: 'image',
      title: 'Awards Ceremony',
      url: 'https://images.pexels.com/photos/3016437/pexels-photo-3016437.jpeg?w=500&h=300&fit=crop',
      category: 'events',
      date: '2024-12-16',
      location: 'Tokyo, Japan',
      likes: 423,
      description: 'Celebrating achievements and excellence'
    },
    {
      id: 6,
      type: 'image',
      title: 'Team Building Event',
      url: 'https://images.pexels.com/photos/3016431/pexels-photo-3016431.jpeg?w=500&h=300&fit=crop',
      category: 'events',
      date: '2024-10-28',
      location: 'Singapore',
      likes: 156,
      description: 'ITFT members coming together'
    },
    {
      id: 7,
      type: 'video',
      title: 'Training Techniques',
      url: 'https://images.pexels.com/photos/3016746/pexels-photo-3016746.jpeg?w=500&h=300&fit=crop',
      category: 'training',
      date: '2024-11-25',
      location: 'Seoul, South Korea',
      likes: 298,
      description: 'Professional training methods',
      duration: '5:20'
    },
    {
      id: 8,
      type: 'image',
      title: 'Regional Championship',
      url: 'https://images.pexels.com/photos/3016434/pexels-photo-3016434.jpeg?w=500&h=300&fit=crop',
      category: 'tournaments',
      date: '2024-09-30',
      location: 'Bangkok, Thailand',
      likes: 312,
      description: 'Competitive regional matches'
    },
    {
      id: 9,
      type: 'image',
      title: 'Equipment Showcase',
      url: 'https://images.pexels.com/photos/3016435/pexels-photo-3016435.jpeg?w=500&h=300&fit=crop',
      category: 'equipment',
      date: '2024-11-10',
      location: 'Hong Kong',
      likes: 78,
      description: 'Latest table tennis equipment and technology'
    }
  ];

  const filteredItems = galleryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || item.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const categories = [
    { id: 'all', name: 'All Media', count: galleryItems.length },
    { id: 'tournaments', name: 'Tournaments', count: galleryItems.filter(item => item.category === 'tournaments').length },
    { id: 'training', name: 'Training', count: galleryItems.filter(item => item.category === 'training').length },
    { id: 'events', name: 'Events', count: galleryItems.filter(item => item.category === 'events').length },
    { id: 'workshops', name: 'Workshops', count: galleryItems.filter(item => item.category === 'workshops').length },
    { id: 'equipment', name: 'Equipment', count: galleryItems.filter(item => item.category === 'equipment').length }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Media Gallery</h1>
          <p className="text-gray-600">Explore photos and videos from ITFT events, training sessions, and achievements</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search gallery..."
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
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedFilter(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedFilter === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
                <span className="ml-1 text-xs opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              <div className="relative">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <div className="bg-white bg-opacity-90 rounded-full p-3">
                      <Play className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                      {item.duration}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                
                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-3">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition-colors">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{item.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 text-gray-600 hover:text-blue-500 transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                  <button className="text-gray-600 hover:text-blue-500 transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Statistics */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">{galleryItems.length}</div>
              <div className="text-blue-100">Total Media</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{galleryItems.filter(item => item.type === 'image').length}</div>
              <div className="text-blue-100">Photos</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{galleryItems.filter(item => item.type === 'video').length}</div>
              <div className="text-blue-100">Videos</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{galleryItems.reduce((sum, item) => sum + item.likes, 0)}</div>
              <div className="text-blue-100">Total Likes</div>
            </div>
          </div>
        </div>

        {/* Modal for Image/Video Preview */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-auto">
              <div className="relative">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-96 object-cover rounded-t-xl"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-colors"
                >
                  ×
                </button>
              </div>
              
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h2>
                <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(selectedImage.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedImage.location}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-red-500 hover:text-red-600 transition-colors">
                      <Heart className="h-5 w-5" />
                      <span>{selectedImage.likes} likes</span>
                    </button>
                    <button className="flex items-center gap-2 text-blue-500 hover:text-blue-600 transition-colors">
                      <Share2 className="h-5 w-5" />
                      <span>Share</span>
                    </button>
                  </div>
                  <button className="flex items-center gap-2 text-green-500 hover:text-green-600 transition-colors">
                    <Download className="h-5 w-5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;