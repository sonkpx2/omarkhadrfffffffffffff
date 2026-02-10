
import React from 'react';
import { SKILLS, SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-indigo-400 font-bold tracking-widest uppercase text-sm">Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white">Mastered Technologies</h3>
          <p className="text-slate-400 max-w-2xl mx-auto">
            I continuously evolve my skill set to stay at the forefront of the industry, 
            adopting modern paradigms and tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SKILL_CATEGORIES.map((category) => (
            <div 
              key={category.id} 
              className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-6 hover:bg-white/[0.07] transition-all hover:translate-y-[-4px]"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center border border-white/10">
                {category.icon}
              </div>
              <h4 className="text-xl font-bold text-white">{category.name}</h4>
              <ul className="space-y-4">
                {SKILLS.filter(s => s.category === category.id).map((skill) => (
                  <li key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-indigo-400 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
