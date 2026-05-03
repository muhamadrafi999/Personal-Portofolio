import React, { useEffect, useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { education } from '../data/education';
import { 
  FiCalendar, FiMapPin, FiBookOpen, FiTrendingUp 
} from 'react-icons/fi';

const Education = () => {
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const timeouts = [];
    education.forEach((_, index) => {
      const timeout = setTimeout(() => {
        setVisibleCards(prev => [...prev, index]);
      }, index * 200);
      timeouts.push(timeout);
    });
    return () => timeouts.forEach(t => clearTimeout(t));
  }, []);

  return (
    <SectionWrapper title="Riwayat Pendidikan">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
            <FiBookOpen className="w-4 h-4 text-accent-light" />
            <span className="text-sm text-accent-light font-medium">My Journey</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold gradient-text mb-2">
            Perjalanan Pendidikan Saya
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Dari dasar hingga mahir dalam dunia teknologi
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-accent via-accent-light to-accent/20 animate-fade-in" />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={edu.id}
                className={`relative transition-all duration-700 ease-out ${
                  visibleCards.includes(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 top-1/2">
                  <div className="relative">
                    <div className="w-7 h-7 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-[10px] font-bold">{edu.level}</span>
                    </div>
                    <div className="absolute inset-0 w-7 h-7 bg-accent rounded-full animate-pulse opacity-20" />
                  </div>
                </div>
                <div className={`flex flex-col md:flex-row items-center gap-4 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  <div className="hidden md:block w-1/2" />
                  <div className="w-full md:w-[45%] pl-12 md:pl-0">
                    <div className="bg-gradient-to-br from-dark/40 to-dark/20 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md hover:border-l-2 hover:border-accent">
                      {/* Card Header */}
                      <div className="relative h-28 bg-gradient-to-r from-accent/20 to-accent-light/20 p-4">
                        <div className="absolute top-2 right-2 text-3xl opacity-20">
                          {edu.icon}
                        </div>
                        <div className="relative">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 bg-accent/20 rounded-full text-[10px] font-semibold text-accent-light">
                              {edu.level}
                            </span>
                            {edu.major && (
                              <span className="px-2 py-0.5 bg-accent/10 rounded-full text-[10px] text-gray-400">
                                {edu.major}
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-white">
                            {edu.schoolName}
                          </h3>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex flex-wrap gap-3 mb-3 text-xs">
                          <div className="flex items-center gap-1 text-gray-400">
                            <FiCalendar className="w-3 h-3 text-accent-light" />
                            <span>{edu.period}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-400">
                            <FiMapPin className="w-3 h-3 text-accent-light" />
                            <span>{edu.location}</span>
                          </div>
                        </div>

                        <p className="text-gray-400 text-xs leading-relaxed">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 p-4 bg-gradient-to-r from-accent/5 to-accent-light/5 rounded-lg border border-accent/20 text-center animate-fade-in">
          <div className="flex justify-center mb-2">
            <FiTrendingUp className="w-5 h-5 text-accent-light" />
          </div>
          <p className="text-gray-400 italic text-xs max-w-md mx-auto">
            "Pendidikan adalah senjata paling ampuh untuk mengubah dunia. Teruslah belajar, 
            karena ilmu yang bermanfaat akan mengangkat derajatmu."
          </p>
          <p className="text-accent-light text-[10px] mt-2">- Muhamad Rafi</p>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default Education;