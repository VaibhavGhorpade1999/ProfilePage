import { motion } from 'framer-motion';
import { Award, Cloud, GraduationCap, Trophy, BookOpen } from 'lucide-react';

const awards = [
  {
    icon: Cloud,
    category: 'CERTIFICATION',
    title: 'Microsoft Azure AI Engineer Associate',
    description: 'Certified expertise in designing and implementing AI solutions on Microsoft Azure platform.',
    color: '#06b6d4',
  },
  {
    icon: Trophy,
    category: 'HACKATHON',
    title: 'Imarticus Data Science Hackathon Winner',
    description: 'Won the Data Science Hackathon organized by KPMG Skillenza at Imarticus Learning.',
    color: '#eab308',
  },
  {
    icon: BookOpen,
    category: 'COURSE',
    title: 'Multi AI Agent Systems with CrewAI',
    description: 'Mastered building multi-agent AI systems using the CrewAI framework for complex task orchestration.',
    color: '#a855f7',
  },
  {
    icon: GraduationCap,
    category: 'COURSE',
    title: 'Finetuning LLMs - DeepLearning.ai',
    description: 'Completed advanced course on fine-tuning Large Language Models for production applications.',
    color: '#4ade80',
  },
  {
    icon: Award,
    category: 'COURSE',
    title: 'AI Empowerment for CEOs & Professionals',
    description: 'Completed the professional AI course by VJAL Institute focusing on enterprise AI adoption.',
    color: '#f97316',
  },
  {
    icon: GraduationCap,
    category: 'EDUCATION',
    title: 'P.G. in Data Analytics & Machine Learning',
    description: 'Post Graduate Program from Imarticus Learning, Pune. Comprehensive training in ML, analytics, and AI.',
    color: '#06b6d4',
  },
];

export default function Awards() {
  return (
    <section id="awards" className="relative z-10 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-14"
        >
          <div className="w-1 h-12 bg-accent-gold rounded" />
          <div>
            <h2 className="text-4xl md:text-5xl font-bold">CREDENTIALS & AWARDS</h2>
            <p className="text-gray-400 text-sm font-mono mt-2">Certifications & Achievements</p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 transition-all"
              style={{ borderLeftWidth: '3px', borderLeftColor: award.color }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${award.color}15` }}
                >
                  <award.icon size={24} style={{ color: award.color }} />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-wider block mb-1" style={{ color: award.color }}>
                    {award.category}
                  </span>
                  <h3 className="text-base font-semibold text-white mb-2">{award.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{award.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
