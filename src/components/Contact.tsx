import React from 'react';
import { motion } from "motion/react";
import { Mail, MessageSquare, Send } from "lucide-react";
import { resumeData } from "../data/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-neutral-950 relative overflow-hidden">
        {/* Abstract background */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">Connect</h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none">
              Let's build <br />
              <span className="text-neutral-600 italic">the future.</span>
            </h3>
            
            <p className="text-xl text-neutral-400 mb-12 max-w-md leading-relaxed">
              Currently looking for <span className="text-white font-medium">collaborations</span> and research opportunities in AI. Whether you have a question or just want to say hi, my inbox is always open.
            </p>

            <div className="space-y-6">
              <a href={`mailto:${resumeData.email}`} className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center group-hover:border-primary transition-colors">
                  <Mail className="w-5 h-5 text-neutral-400 group-hover:text-primary" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-0.5">Quick Email</div>
                  <div className="text-lg font-medium">{resumeData.email}</div>
                </div>
              </a>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center group-hover:border-primary transition-colors">
                  <MessageSquare className="w-5 h-5 text-neutral-400 group-hover:text-primary" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-0.5">Availability</div>
                  <div className="text-lg font-medium">{resumeData.contact.availability}</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-[2rem] bg-neutral-900/50 border border-neutral-800 backdrop-blur-xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 ml-1">Your Name</label>
                  <Input placeholder="John Doe" className="bg-neutral-950/50 border-neutral-800 rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 ml-1">Email Address</label>
                  <Input placeholder="john@example.com" type="email" className="bg-neutral-950/50 border-neutral-800 rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 ml-1">Project Details</label>
                <Textarea placeholder="What's on your mind?" className="bg-neutral-950/50 border-neutral-800 rounded-2xl min-h-[150px] resize-none" />
              </div>
              <Button size="lg" className="w-full rounded-2xl h-14 group">
                Send Transmission
                <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
