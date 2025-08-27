import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "B.E. Electronics and Instrumentation Engineering",
      institution: "Kongu Engineering College, Erode",
      grade: "CGPA 8.40",
      period: "2022 – 2026",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "from-purple-600 to-pink-600"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Thirumurugan Matric Higher Secondary School, Tiruppur",
      grade: "89.3%",
      period: "2022",
      icon: <Award className="w-6 h-6" />,
      color: "from-pink-600 to-blue-600"
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Thirumurugan Matric Higher Secondary School, Tiruppur",
      grade: "97.4%",
      period: "2020",
      icon: <Award className="w-6 h-6" />,
      color: "from-blue-600 to-purple-600"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className={`flex-shrink-0 p-4 bg-gradient-to-r ${edu.color} text-white rounded-full`}>
                    {edu.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{edu.degree}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                        <span>{edu.institution}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-pink-600" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <div className={`px-4 py-2 bg-gradient-to-r ${edu.color} text-white rounded-full font-semibold`}>
                      {edu.grade}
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

export default Education;