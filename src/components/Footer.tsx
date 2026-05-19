import React from 'react';
import { resumeData } from "../data/resume";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
           <span className="bg-primary text-primary-foreground px-2 py-0.5 rounded italic font-bold">P</span>
           <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-neutral-400">© 2026 Premkumar S</span>
        </div>
        
        <div className="flex gap-10">
          {resumeData.contact.socials.map((social) => (
            <a 
              key={social.name} 
              href={social.url} 
              target="_blank" 
              rel="noreferrer"
              className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-500 hover:text-primary transition-colors"
            >
              {social.name}
            </a>
          ))}
        </div>

        <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-600">
          Built with precision & intelligence
        </div>
      </div>
    </footer>
  );
};

export default Footer;
