import React, { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { hardSkills, softSkills } from '../data/skills';
import { FiCode, FiUserCheck, FiTrendingUp } from 'react-icons/fi';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('hard');

  return (
    <SectionWrapper title="Kemampuan Saya">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
          <FiCode className="w-4 h-4 text-accent-light" />
          <span className="text-sm text-accent-light font-medium">My Skills</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-3">
          Apa Yang Saya Kuasai
        </h2>
        <p className="text-gray-400 text-sm max-w-lg mx-auto">
          Berikut adalah gambaran umum tentang kemampuan teknis dan non-teknis yang saya miliki
        </p>
      </div>
      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => setActiveTab('hard')}
          className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
            activeTab === 'hard'
              ? 'bg-gradient-to-r from-accent to-accent-light text-white shadow-lg scale-105'
              : 'bg-dark/30 text-gray-400 hover:bg-dark/50 hover:text-gray-200'
          }`}
        >
          <FiCode className="w-4 h-4" />
          Hard Skills
        </button>
        <button
          onClick={() => setActiveTab('soft')}
          className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
            activeTab === 'soft'
              ? 'bg-gradient-to-r from-accent to-accent-light text-white shadow-lg scale-105'
              : 'bg-dark/30 text-gray-400 hover:bg-dark/50 hover:text-gray-200'
          }`}
        >
          <FiUserCheck className="w-4 h-4" />
          Soft Skills
        </button>
      </div>
      {activeTab === 'hard' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {hardSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-gradient-to-br from-dark/40 to-dark/20 rounded-xl p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2 text-white group-hover:text-accent-light transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 'soft' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {softSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-gradient-to-br from-dark/40 to-dark/20 rounded-xl p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2 text-white group-hover:text-accent-light transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-12 p-5 bg-gradient-to-r from-accent/5 to-accent-light/5 rounded-xl border border-accent/20 text-center">
        <div className="flex justify-center mb-2">
          <FiTrendingUp className="w-6 h-6 text-accent-light" />
        </div>
        <p className="text-gray-400 italic text-sm max-w-md mx-auto">
          "Teruslah belajar dan berkembang. Skill hari ini mungkin tidak cukup untuk tantangan besok."
        </p>
        <p className="text-accent-light text-xs mt-2">- Muhamad Rafi</p>
      </div>
    </SectionWrapper>
  );
};

export default Skills;