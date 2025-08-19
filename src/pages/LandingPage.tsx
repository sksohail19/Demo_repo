import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Trophy, Calendar, Award, Megaphone, ImageIcon } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Calendar,
      title: 'Event Management',
      description: 'Comprehensive event showcase and management tools',
      link: '/events'
    },
    {
      icon: Trophy,
      title: 'Results & Rankings',
      description: 'Real-time results and performance tracking',
      link: '/results'
    },
    {
      icon: Users,
      title: 'Member Profiles',
      description: 'Detailed showcase of ITFT members and leaders',
      link: '/members'
    },
    {
      icon: Megaphone,
      title: 'Announcements',
      description: 'Latest updates and important notifications',
      link: '/announcements'
    },
    {
      icon: ImageIcon,
      title: 'Media Gallery',
      description: 'Photos and videos from ITFT events and activities',
      link: '/gallery'
    },
    {
      icon: Award,
      title: 'Achievements',
      description: 'Recognition and awards for outstanding performance',
      link: '/achievements'
    }
  ];

  const stats = [
    { number: '500+', label: 'Active Members' },
    { number: '150+', label: 'Events Hosted' },
    { number: '25+', label: 'Championships' },
    { number: '10+', label: 'Years of Excellence' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Welcome to <span className="text-yellow-400">ITFT Connect</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Your gateway to transparency, excellence, and community engagement within the International Table Tennis Federation
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/events"
                className="inline-flex items-center px-8 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-lg hover:bg-yellow-300 transition-all duration-200 transform hover:scale-105"
              >
                Explore Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/members"
                className="inline-flex items-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-900 transition-all duration-200"
              >
                Meet Our Members
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Platform Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to stay connected with ITFT activities, achievements, and community updates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-200 transition-colors">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-blue-100 text-lg mb-6">
                ITFT Connect represents our commitment to transparency, excellence, and community engagement. 
                We believe in open communication, celebrating achievements, and fostering a strong community of table tennis enthusiasts.
              </p>
              <ul className="space-y-3 text-blue-100">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                  Promoting transparency in all activities
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                  Recognizing member achievements
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                  Building stronger community connections
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                  Facilitating easy access to information
                </li>
              </ul>
            </div>
            <div className="bg-blue-800 rounded-2xl p-8 text-center">
              <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Excellence in Every Detail</h3>
              <p className="text-blue-100">
                From event management to member recognition, we strive for excellence in every aspect of our platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Join the ITFT Community
          </h2>
          <p className="text-blue-800 text-lg mb-8 max-w-2xl mx-auto">
            Stay updated with the latest events, results, and achievements. Be part of our growing community.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/announcements"
              className="inline-flex items-center px-8 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition-all duration-200"
            >
              Latest Updates
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center px-8 py-3 border-2 border-blue-900 text-blue-900 font-semibold rounded-lg hover:bg-blue-900 hover:text-white transition-all duration-200"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;