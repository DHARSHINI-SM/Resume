import React from 'react';
import { Users, Star, Calendar } from 'lucide-react';

const Memberships = () => {
  const memberships = [
    {
      title: "Executive Member",
      organization: "EIE Association",
      period: "2023 – 2024",
      description: "Active leadership role in organizing departmental events and fostering student engagement in Electronics and Instrumentation Engineering.",
      icon: <Star className="w-6 h-6" />,
      color: "from-purple-600 to-pink-600",
      isExecutive: true
    },
    {
      title: "Member",
      organization: "ISOI Student Chapter",
      period: "2023 – 2026",
      description: "Participating in instrumentation and control systems related activities and professional development programs.",
      icon: <Users className="w-6 h-6" />,
      color: "from-pink-600 to-blue-600",
      isExecutive: false
    },
    {
      title: "Member",
      organization: "ISTE Student Chapter",
      period: "2023 – 2026",
      description: "Engaging in technical workshops, seminars, and collaborative learning opportunities in engineering and technology.",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-600 to-purple-600",
      isExecutive: false
    }
  ];

  return (
    <section id="memberships" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Memberships</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {memberships.map((membership, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 rounded-xl p-8 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl"
              >
                <div className="text-center mb-6">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${membership.color} text-white rounded-full mb-4`}>
                    {membership.icon}
                  </div>
                  {membership.isExecutive && (
                    <div className="inline-block px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-semibold rounded-full mb-2">
                      Executive Role
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{membership.title}</h3>
                  <h4 className="text-lg font-semibold text-purple-600 mb-3">{membership.organization}</h4>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed text-center">{membership.description}</p>
                
                <div className="flex items-center justify-center text-gray-500">
                  <Calendar className="w-4 h-4 mr-2 text-purple-600" />
                  <span className="font-medium">{membership.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Memberships;