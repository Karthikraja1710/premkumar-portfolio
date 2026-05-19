import React from 'react';
import { motion } from "motion/react";
import { resumeData } from "../data/resume";

const About = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-12 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">The Narrative</h2>
              <p className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
                An AI researcher focused on the intersection of <span className="text-neutral-500">biological complexity</span> and <span className="text-neutral-100">computational intelligence</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="prose prose-invert max-w-none text-xl text-neutral-400 leading-relaxed"
            >
              <p>
                {resumeData.summary}
              </p>
              <p className="mt-6">
                Based in <span className="text-white font-medium">{resumeData.location}</span>, I specialize in building data pipelines that transform raw, unstructured information into actionable insights. My journey began with a curiosity for how data can explain the world, which quickly evolved into a technical pursuit of mastering deep learning architectures.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {resumeData.statistics.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800"
                >
                  <div className="text-2xl font-black mb-1">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
