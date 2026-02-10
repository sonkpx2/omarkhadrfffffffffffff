
import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-indigo-400 font-bold tracking-widest uppercase text-sm">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white">Featured Work</h3>
          </div>
          <p className="text-slate-400 max-w-md">
            A selection of projects that showcase my technical depth and problem-solving abilities across various domains.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group flex flex-col bg-slate-900 rounded-3xl overflow-hidden border border-white/5 hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a href={project.github} className="p-3 bg-white/10 backdrop-blur rounded-full hover:bg-white/20 transition-colors text-white" aria-label="GitHub">
                    <Github size={20} />
                  </a>
                  <a href={project.link} className="p-3 bg-white/10 backdrop-blur rounded-full hover:bg-white/20 transition-colors text-white" aria-label="Live Demo">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-bold rounded-full border border-indigo-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <a 
                    href={project.link} 
                    className="text-white text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Case Study <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://github.com" 
            target="_blank" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all"
          >
            <Github size={20} /> View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
