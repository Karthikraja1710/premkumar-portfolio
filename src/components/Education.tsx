import React from 'react';
import { motion } from "motion/react";
import { resumeData } from "../data/resume";
import { GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">Academic</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter">Education</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resumeData.education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-3xl bg-neutral-900 border border-neutral-800 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <GraduationCap className="w-24 h-24" />
              </div>
              
              <div className="relative z-10">
                <div className="mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest w-fit">
                  {edu.period}
                </div>
                <h4 className="text-2xl font-bold mb-2 tracking-tight">{edu.degree}</h4>
                <p className="text-neutral-500 font-medium mb-6 uppercase tracking-widest text-xs italic">{edu.institution}</p>
                <p className="text-neutral-400 leading-relaxed max-w-lg">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
