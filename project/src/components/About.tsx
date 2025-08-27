import React from 'react';
import { GraduationCap, Heart, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                I am an Electronics and Instrumentation Engineering student at Kongu Engineering College 
                with a CGPA of 8.40 (till 6th semester). Passionate about Digital Logic Circuits, 
                Transducer Engineering, and applying my knowledge to develop innovative solutions.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                I seek opportunities to learn, grow, and contribute effectively to the field of 
                engineering while making a positive impact through technology and innovation.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <div className="flex-shrink-0">
                  <GraduationCap className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Education Focus</h3>
                  <p className="text-gray-600">
                    Specializing in Electronics and Instrumentation Engineering with strong academic performance
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <div className="flex-shrink-0">
                  <Heart className="w-8 h-8 text-pink-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Passion</h3>
                  <p className="text-gray-600">
                    Digital Logic Circuits and Transducer Engineering drive my curiosity and learning
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-pink-50 to-blue-50 rounded-xl">
                <div className="flex-shrink-0">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Goal</h3>
                  <p className="text-gray-600">
                    To contribute effectively to innovative engineering solutions and continuous growth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;