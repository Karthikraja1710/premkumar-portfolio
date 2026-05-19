import React from 'react';
import { motion } from "motion/react";
import { resumeData } from "../data/resume";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  return (
    <section id="skills" className="py-32 bg-neutral-900/40">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">Technical Stack</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter">Tools of my Trade</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resumeData.skills.map((skillGroup, i) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full bg-neutral-900 border-neutral-800 overflow-hidden group hover:border-primary/50 transition-colors">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <skillGroup.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold mb-4 tracking-tight">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-neutral-800 hover:bg-neutral-700 text-neutral-100 border-none px-3 py-1 font-mono text-[10px]">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
