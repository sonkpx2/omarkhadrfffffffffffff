
import React from 'react';
import { Code, Heart } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
             <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                <Code size={20} className="text-white" />
             </div>
             <div>
                <h5 className="font-bold text-white tracking-tight">NEXUS</h5>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Portfolio 2024</p>
             </div>
          </div>

          <div className="flex items-center gap-4">
             {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name}
                  href={social.url}
                  className="text-slate-500 hover:text-white transition-colors p-2"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
             ))}
          </div>

          <p className="text-slate-500 text-sm flex items-center gap-1.5">
            Crafted with <Heart size={14} className="text-red-500 fill-current" /> by nexus.dev
          </p>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs">
            © 2024 NEXUS Portfolio. All rights reserved. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
