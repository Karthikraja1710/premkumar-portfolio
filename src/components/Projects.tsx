import React, { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { resumeData } from "../data/resume";
import { ExternalLink, Github, Folder } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(resumeData.projects.map(p => p.category))];

  const filteredProjects = filter === 'All' 
    ? resumeData.projects 
    : resumeData.projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 bg-neutral-900/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">Works</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tighter">Projects</h3>
          </motion.div>

          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  filter === cat 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-primary/50 transition-colors"
              >
                <div className="aspect-video w-full bg-neutral-800 overflow-hidden relative">
                   {/* Placeholder for project image */}
                   <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <Folder className="w-24 h-24" />
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent opacity-60" />
                   
                   <div className="absolute top-6 left-6">
                      <Badge className="bg-primary/20 text-primary border-primary/20 backdrop-blur-md uppercase tracking-widest text-[10px] py-1 px-3">
                        {project.category}
                      </Badge>
                   </div>
                </div>

                <div className="p-8">
                  <h4 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors">{project.title}</h4>
                  <p className="text-neutral-400 mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-800 pt-6">
                    <div className="flex gap-4">
                      <a href={project.link} className="text-neutral-400 hover:text-white flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                        <Github className="w-4 h-4" /> Code
                      </a>
                      <a href={project.link} className="text-neutral-400 hover:text-white flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                        <ExternalLink className="w-4 h-4" /> Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
