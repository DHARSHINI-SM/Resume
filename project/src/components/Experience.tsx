import React from 'react';
import { MapPin, Calendar, Building, Users } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Industrial Visit",
      organization: "Fluid Control Research Institute",
      location: "Palakkad",
      date: "November 2023",
      description: "Gained insights into fluid control systems and research methodologies in industrial applications.",
      icon: <Building className="w-6 h-6" />,
      color: "from-blue-600 to-purple-600"
    },
    {
      title: "Industrial Training",
      organization: "Sakthi Sugars",
      location: "Appakudal",
      date: "9 Days Training",
      description: "Hands-on training in sugar manufacturing processes, quality control, and industrial operations.",
      icon: <Users className="w-6 h-6" />,
      color: "from-green-600 to-blue-600"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Industrial Visits & Training</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className={`flex-shrink-0 p-4 bg-gradient-to-r ${exp.color} text-white rounded-full`}>
                    {exp.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                    <h4 className="text-lg font-semibold text-purple-600 mb-3">{exp.organization}</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">{exp.description}</p>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-500">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-pink-600" />
                        <span>{exp.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;