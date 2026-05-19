import React from 'react';
import { motion } from "motion/react";
import { resumeData } from "../data/resume";
import { Briefcase } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">Journey</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter">Experience</h3>
        </motion.div>

        <div className="relative border-l border-neutral-800 ml-4 md:ml-6 space-y-16">
          {resumeData.experience.map((exp, i) => (
            <motion.div
              key={exp.role + i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-neutral-950" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-2xl font-bold tracking-tight">{exp.role}</h4>
                  <p className="text-primary font-mono text-sm uppercase tracking-widest">{exp.company}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-bold text-neutral-500 w-fit">
                  {exp.period}
                </div>
              </div>
              
              <div className="max-w-3xl">
                <p className="text-neutral-400 text-lg mb-6 leading-relaxed">
                  {exp.description}
                </p>
                <ul className="space-y-3">
                  {exp.achievements.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-neutral-300">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
