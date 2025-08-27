import React from 'react';
import { Lightbulb, FileText, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Smart Monitoring System For Tunnel Booster Fans",
      type: "Project",
      description: "An innovative monitoring system designed to enhance the efficiency and safety of tunnel ventilation systems. Presented at Proof of Concept and Ruby Year Celebration at KEC.",
      venue: "Proof of Concept & Ruby Year Celebration, KEC",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "from-blue-600 to-purple-600"
    },
    {
      title: "Climber Vegetation Detection Machine",
      type: "Research Paper",
      description: "A research paper on automated detection systems for climbing vegetation, contributing to agricultural technology advancement.",
      venue: "Yukta 2K24, PSG Tech",
      icon: <FileText className="w-6 h-6" />,
      color: "from-green-600 to-blue-600"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Projects & Papers</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 rounded-xl p-8 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className={`flex-shrink-0 p-3 bg-gradient-to-r ${project.color} text-white rounded-full`}>
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <div className={`inline-block px-3 py-1 bg-gradient-to-r ${project.color} text-white text-sm font-semibold rounded-full mb-2`}>
                      {project.type}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex items-center text-purple-600 font-medium">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  <span className="text-sm">{project.venue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;