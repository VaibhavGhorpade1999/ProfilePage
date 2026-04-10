import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Eye, Download } from 'lucide-react';
import ProfileSphere from './ProfileSphere';

const bios = [
  "Building intelligent systems that transform healthcare workflows with 96% accuracy.",
  "Azure-certified AI Engineer crafting scalable GenAI solutions for enterprise.",
  "Turning unstructured data into actionable insights with LLMs and RAG pipelines.",
  "Automating quality assurance and reducing manual workloads by 65%+ with AI.",
  "Designing multi-agent architectures with LangChain, CrewAI, and GPT-4o.",
  "From IVR navigation to PPE detection — shipping AI that solves real problems.",
  "Fine-tuning LLMs and building vector search systems for production use.",
  "Engineering conversational AI that understands context and delivers results.",
];

export default function Hero() {
  const [bioIndex, setBioIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const typeText = useCallback((text: string) => {
    setIsTyping(true);
    setDisplayText('');
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 30);
    return interval;
  }, []);

  useEffect(() => {
    const interval = typeText(bios[bioIndex]);
    return () => clearInterval(interval);
  }, [bioIndex, typeText]);

  const generateNewBio = () => {
    setBioIndex((prev) => (prev + 1) % bios.length);
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/5"
      >
        <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
        <span className="text-xs font-mono text-accent-cyan tracking-widest">SYSTEM ONLINE</span>
      </motion.div>

      {/* Profile photo with 3D sphere */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative w-56 h-56 mb-8"
      >
        <ProfileSphere />
        <img
          src="/profile.jpg"
          alt="Vaibhav Ghorpade"
          className="absolute inset-0 m-auto w-44 h-44 rounded-full object-cover object-top border-2 border-white/20 shadow-lg shadow-accent-cyan/20 z-10"
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-3 text-center"
        style={{ textShadow: '0 0 40px rgba(6, 182, 212, 0.15)' }}
      >
        VAIBHAV GHORPADE
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-accent-cyan font-mono text-lg md:text-xl tracking-[0.3em] mb-10"
      >
        AI / ML ENGINEER
      </motion.p>

      {/* Terminal bio box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="glass-card rounded-xl p-4 max-w-xl w-full mb-6"
      >
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-xs font-mono text-gray-500 ml-2">NEURAL_CORE // BIO_GENERATOR</span>
        </div>
        <p className={`text-sm font-mono text-gray-300 min-h-[2.5rem] ${isTyping ? 'typewriter-cursor' : ''}`}>
          {displayText}
        </p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={generateNewBio}
        className="text-xs font-mono text-accent-cyan border border-accent-cyan/40 px-4 py-2 rounded-full hover:bg-accent-cyan/10 transition-colors mb-10"
      >
        GENERATE NEW BIO
      </motion.button>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-2xl w-full"
      >
        {[
          { value: '2.8+', label: 'YEARS EXP' },
          { value: '96%', label: 'AI ACCURACY' },
          { value: '6+', label: 'AI PROJECTS' },
          { value: '65%', label: 'WORKLOAD CUT' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent-cyan font-mono">{stat.value}</div>
            <div className="text-xs text-gray-500 font-mono tracking-wider mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        className="flex flex-wrap gap-4 justify-center mb-12"
      >
        <a
          href="#projects"
          className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full font-mono text-sm hover:border-accent-cyan hover:text-accent-cyan transition-all"
        >
          <Eye size={16} />
          VIEW MY WORK
        </a>
        <a
          href="/Vaibhav_Ghorpade_Resume.pdf"
          download
          className="flex items-center gap-2 px-6 py-3 bg-accent-cyan text-black rounded-full font-mono text-sm font-semibold hover:bg-cyan-400 transition-all"
        >
          <Download size={16} />
          DOWNLOAD CV
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
