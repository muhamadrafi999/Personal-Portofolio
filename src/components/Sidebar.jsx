import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, FiAward, FiFolder, FiCpu, FiMail, 
  FiGithub, FiLinkedin, FiInstagram, FiMenu, FiX,
  FiBookOpen 
} from 'react-icons/fi';
import ProfilePhoto from '../assets/images/Foto_Muhamad Rafi.jpg';

const Sidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { path: "/", name: "Home", icon: FiHome },
    { path: "/education", name: "Education", icon: FiBookOpen },
    { path: "/certificates", name: "Certificates", icon: FiAward },
    { path: "/projects", name: "Projects", icon: FiFolder },
    { path: "/skills", name: "Skills", icon: FiCpu },
    { path: "/contact", name: "Contact", icon: FiMail },
  ];

  const socialLinks = [
    { icon: FiGithub, url: "https://github.com/muhamadrafi999", color: "hover:text-gray-300" },
    { icon: FiLinkedin, url: "https://www.linkedin.com/in/muhamad-rafi-b07baa375", color: "hover:text-blue-400" },
    { icon: FiInstagram, url: "https://www.instagram.com/raff.piee/", color: "hover:text-pink-400" },
  ];

  return (
    <>
      {/* Mobile menu button - tidak menutupi konten */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-darker/90 backdrop-blur-md p-2 rounded-xl shadow-lg"
        style={{ marginTop: '0.5rem' }}
      >
        {isOpen ? <FiX className="w-6 h-6 text-white" /> : <FiMenu className="w-6 h-6 text-white" />}
      </button>
      
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 z-40 lg:hidden" onClick={() => setIsOpen(false)} />
      )}
      
      <div className={`
        fixed top-0 left-0 h-auto min-h-screen z-40 transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:block
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="w-72 bg-gradient-to-b from-darker to-dark shadow-2xl rounded-r-3xl border-r border-gray-800 flex flex-col min-h-screen">
          <div className="pt-8 pb-6 px-6 border-b border-gray-800 text-center">
            <div className="relative inline-block mb-4">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent-light rounded-full blur opacity-40" />
              <img
                src={ProfilePhoto}
                alt="Profile"
                className="relative w-24 h-24 rounded-full object-cover border-2 border-dark mx-auto"
              />
              <div className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-dark" />
            </div>
            <h3 className="font-bold text-xl text-white">Muhamad Rafi</h3>
            <p className="text-sm text-accent-light mt-1">Web Developer Enthusiast</p>
            <p className="text-xs text-gray-500 mt-2 italic">"Code. Create. Innovate."</p>
          </div>
          <div className="flex-1 px-4 py-6">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-accent text-white shadow-lg'
                        : 'text-gray-400 hover:bg-dark/50 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                    {isActive && <div className="ml-auto w-1 h-5 bg-white rounded-full" />}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="px-6 pb-8 mt-auto">
            <div className="flex justify-center gap-6">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-all duration-300 hover:-translate-y-1 ${social.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;