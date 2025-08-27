import React from 'react';
import { Trophy, Award } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Achievements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0 p-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full">
                <Trophy className="w-8 h-8" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Third Prize Winner</h3>
                <h4 className="text-xl font-semibold text-purple-600 mb-2">Proof of Concept Competition</h4>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Won Third Prize for presenting the <strong>Smart Monitoring System For Tunnel Booster Fans</strong> project, 
                  demonstrating innovative engineering solutions and technical excellence.
                </p>
              </div>
              
              <div className="flex-shrink-0">
                <div className="flex items-center px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full font-semibold">
                  <Award className="w-5 h-5 mr-2" />
                  3rd Place
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;