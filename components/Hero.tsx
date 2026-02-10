
import React from 'react';
// Fix: Added Terminal and Layout to the imports from lucide-react to resolve missing component errors.
import { ArrowRight, Download, Github, Linkedin, Twitter, Terminal, Layout } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="space-y-4">
            <h2 className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold tracking-wider uppercase">
              Available for new projects
            </h2>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight text-white">
              Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">future</span> of the web.
            </h1>
            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              I'm a senior full-stack engineer specialized in creating high-performance, 
              scalable, and delightful digital experiences using modern technologies.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all hover:translate-y-[-2px] shadow-lg shadow-indigo-600/20"
            >
              View Work <ArrowRight size={20} />
            </a>
            <a 
              href="#contact" 
              className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 transition-all hover:translate-y-[-2px]"
            >
              Get in Touch
            </a>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Connect</span>
            <div className="h-px w-12 bg-slate-800" />
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  className="p-2 bg-slate-900 rounded-lg text-slate-400 hover:text-white hover:bg-indigo-600 transition-all"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden md:block relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
           <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden border border-white/10 group">
              <img 
                src="https://picsum.photos/seed/developer/800/800" 
                alt="Portrait" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
           </div>
           
           {/* Floating elements */}
           <div className="absolute -top-6 -right-6 p-4 bg-slate-900/90 backdrop-blur border border-white/10 rounded-2xl shadow-xl animate-bounce delay-1000 duration-[3000ms]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  {/* Fix: Using the newly imported Terminal icon */}
                  <Terminal size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Experience</p>
                  <p className="text-sm text-white font-bold">8+ Years</p>
                </div>
              </div>
           </div>

           <div className="absolute -bottom-8 -left-8 p-4 bg-slate-900/90 backdrop-blur border border-white/10 rounded-2xl shadow-xl animate-bounce duration-[4000ms]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  {/* Fix: Using the newly imported Layout icon */}
                  <Layout size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Projects Done</p>
                  <p className="text-sm text-white font-bold">120+ Web Apps</p>
                </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
