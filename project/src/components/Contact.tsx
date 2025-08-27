import React from 'react';
import { Phone, Mail, MapPin, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "+91 9043417973",
      href: "tel:+919043417973",
      color: "from-green-600 to-blue-600"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "dharshinisenthilsmd@gmail.com",
      href: "mailto:dharshinisenthilsmd@gmail.com",
      color: "from-blue-600 to-purple-600"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Location",
      value: "Tiruppur",
      href: "#",
      color: "from-purple-600 to-pink-600"
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      value: "linkedin.com/in/dharshinism/",
      href: "https://linkedin.com/in/dharshinism/",
      color: "from-blue-700 to-blue-500"
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      value: "github.com/DHARSHINI-SM",
      href: "https://github.com/DHARSHINI-SM",
      color: "from-gray-700 to-gray-900"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just having a conversation about technology and engineering.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <a
                key={index}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : '_self'}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : ''}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="text-center">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${contact.color} text-white rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {contact.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{contact.label}</h3>
                  <p className="text-gray-600 break-all">{contact.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="inline-flex p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full mb-6">
                <Send className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Let's Connect!</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you're looking for a passionate engineering student for internships, projects, or collaborations, 
                I'd love to hear from you. Feel free to reach out through any of the channels above.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:dharshinisenthilsmd@gmail.com"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  <Mail className="mr-2" size={20} />
                  Send Email
                </a>
                <a
                  href="https://linkedin.com/in/dharshinism/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300"
                >
                  <Linkedin className="mr-2" size={20} />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-purple-200">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-600">
            © 2024 Dharshini S M. Built with passion and dedication.
          </p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;