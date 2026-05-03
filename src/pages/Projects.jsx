import React, { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { projects } from '../data/projects';
import { FiGithub, FiExternalLink, FiCode, FiFolder } from 'react-icons/fi';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <SectionWrapper title="Projek Saya">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
          <FiFolder className="w-4 h-4 text-accent-light" />
          <span className="text-sm text-accent-light font-medium">Portfolio</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold gradient-text mb-2">
          Beberapa Projek Yang Telah Saya Buat
        </h2>
        <p className="text-gray-400 text-sm max-w-lg mx-auto">
          Berikut adalah beberapa proyek yang telah saya kembangkan
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="group bg-gradient-to-br from-dark/40 to-dark/20 rounded-xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="relative overflow-hidden h-52">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-60" />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 3).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-dark/80 backdrop-blur-sm rounded-md text-[10px] text-accent-light"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2 py-0.5 bg-dark/80 backdrop-blur-sm rounded-md text-[10px] text-gray-400">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-xl text-white group-hover:text-accent-light transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex items-center gap-1 text-accent-light">
                  <FiCode className="w-4 h-4" />
                </div>
              </div>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-dark/50 rounded-md text-xs text-accent-light border border-accent/20 transition-all duration-300 hover:border-accent/50 hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 pt-2 border-t border-gray-800/50">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent-light transition-all duration-300 hover:gap-3"
                >
                  <FiExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent-light transition-all duration-300 hover:gap-3"
                >
                  <FiGithub className="w-4 h-4" />
                  Source Code
                </a>
              </div>
            </div>
            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0 opacity-0 transition-opacity duration-500 pointer-events-none ${
              hoveredProject === project.id ? 'opacity-100' : ''
            }`} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;