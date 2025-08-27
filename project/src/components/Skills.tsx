import React from 'react';
import { Code, Cpu, Globe, BookOpen } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Technical Skills",
      icon: <Cpu className="w-6 h-6" />,
      skills: ["Digital Logic Circuits", "Transducer Engineering", "Programming in C (Basic)", "Keil & Proteus (Basic)"],
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Additional Courses",
      icon: <BookOpen className="w-6 h-6" />,
      skills: ["DCS & PLC Engineering", "Git & Github Version Control"],
      color: "from-pink-600 to-blue-600"
    },
    {
      title: "Languages",
      icon: <Globe className="w-6 h-6" />,
      skills: ["Tamil", "English"],
      color: "from-blue-600 to-purple-600"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Skills & Courses</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 rounded-xl p-8 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl"
              >
                <div className="text-center mb-6">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${category.color} text-white rounded-full mb-4`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
                </div>
                
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="bg-white rounded-lg p-3 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;