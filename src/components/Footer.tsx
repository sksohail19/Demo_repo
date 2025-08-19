import React from 'react';
import { Trophy, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Trophy className="h-8 w-8 text-yellow-400" />
              <span className="text-xl font-bold">ITFT Connect</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              The official digital platform for ITFT - promoting transparency, excellence, and community engagement in our organization.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/events" className="hover:text-white transition-colors">Events</a></li>
              <li><a href="/results" className="hover:text-white transition-colors">Results</a></li>
              <li><a href="/members" className="hover:text-white transition-colors">Members</a></li>
              <li><a href="/achievements" className="hover:text-white transition-colors">Achievements</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contact@itft.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>ITFT Headquarters</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 ITFT Connect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;