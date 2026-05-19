import React from 'react';
import { motion } from "motion/react";
import { ArrowRight, Download, Terminal, Brain, Database } from "lucide-react";
import { resumeData } from "../data/resume";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px]" />
        
        {/* Abstract lines/grid */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Available for Opportunities</span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
            {resumeData.name.split(' ')[0]} <br />
            <span className="text-neutral-600 italic">
              {resumeData.name.split(' ')[1]}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-neutral-400 font-medium max-w-lg mb-8 leading-relaxed">
            Crafting <span className="text-white">intelligent systems</span> through pure data and advanced <span className="text-white">AI architectures</span>.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-8 h-14 text-md group" asChild>
              <a href="#contact">
                Hire Me 
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-md border-neutral-800" asChild>
              <a href="#">
                Download CV 
                <Download className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
          
          <div className="mt-12 flex gap-8">
            {[
              { label: "Role", icon: Brain, value: "AI Engineer" },
              { label: "Focus", icon: Database, value: "Medical AI" },
              { label: "Base", icon: Terminal, value: "Python / ML" }
            ].map((item, i) => (
              <div key={item.label} className="group">
                <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1 group-hover:text-primary transition-colors">{item.label}</div>
                <div className="text-xs font-mono flex items-center gap-2">
                  <item.icon className="w-3 h-3 text-neutral-400" />
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-square w-full max-w-[500px] ml-auto">
            {/* Visual AI representation */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-blue-600/30 rounded-full blur-[100px] animate-pulse" />
            <div className="relative z-10 w-full h-full rounded-2xl border border-neutral-800 bg-neutral-900/50 backdrop-blur-2xl overflow-hidden flex items-center justify-center p-12">
               <div className="grid grid-cols-4 gap-4 w-full h-full opacity-40">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1, 0.5, 1] }}
                      transition={{ delay: i * 0.05, repeat: Infinity, duration: 4 }}
                      className="bg-primary/20 border border-primary/40 rounded-sm"
                    />
                  ))}
               </div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <Brain className="w-32 h-32 text-primary drop-shadow-[0_0_20px_rgba(var(--primary),0.5)]" />
               </div>
            </div>
            
            {/* Floating metrics */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -top-4 -right-4 p-4 rounded-xl bg-neutral-900 border border-neutral-800 shadow-2xl z-20"
            >
              <div className="text-[10px] font-bold text-neutral-500 uppercase mb-1">Model Accuracy</div>
              <div className="text-2xl font-black text-primary">98.4%</div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 p-4 rounded-xl bg-neutral-900 border border-neutral-800 shadow-2xl z-20"
            >
              <div className="text-[10px] font-bold text-neutral-500 uppercase mb-1">Processing Speed</div>
              <div className="text-2xl font-black text-blue-500">2.4ms</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
