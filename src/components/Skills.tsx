import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const skillCategories = [
  {
    title: 'AI & Machine Learning',
    gradient: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'NLP & LLMs (GPT-4o, LangChain)', level: 95 },
      { name: 'RAG & Vector Search', level: 90 },
      { name: 'Computer Vision (YOLOv8)', level: 85 },
      { name: 'Speech Recognition (Deepgram)', level: 88 },
      { name: 'Model Fine-Tuning', level: 85 },
      { name: 'CrewAI / Multi-Agent Systems', level: 82 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    gradient: 'from-purple-500 to-cyan-500',
    skills: [
      { name: 'Microsoft Azure AI Services', level: 92 },
      { name: 'Azure Functions & Blob Storage', level: 88 },
      { name: 'Docker & Containerization', level: 80 },
      { name: 'CI/CD Pipelines', level: 78 },
      { name: 'Azure DevOps', level: 85 },
      { name: 'Azure Cosmos DB', level: 80 },
    ],
  },
  {
    title: 'Development',
    gradient: 'from-teal-500 to-emerald-500',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'FastAPI / Flask / Django', level: 90 },
      { name: 'SQL', level: 85 },
      { name: 'JavaScript / React', level: 75 },
      { name: 'WebSocket / REST APIs', level: 88 },
      { name: 'Bash Scripting', level: 72 },
    ],
  },
  {
    title: 'Data & Analytics',
    gradient: 'from-orange-500 to-red-500',
    skills: [
      { name: 'ChromaDB / Pinecone / FAISS', level: 90 },
      { name: 'Weaviate / Vector DBs', level: 85 },
      { name: 'PowerBI / Tableau', level: 78 },
      { name: 'PyTorch / TensorFlow / Keras', level: 85 },
      { name: 'Matplotlib / Seaborn', level: 80 },
      { name: 'OpenCV / Image Processing', level: 82 },
    ],
  },
];

function SkillCard({ category, index }: { category: typeof skillCategories[0]; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['3deg', '-3deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-3deg', '3deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card rounded-2xl p-7 md:p-8"
    >
      <h3 className={`text-xl font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent mb-6`}>
        {category.title}
      </h3>
      <div className="space-y-4">
        {category.skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-gray-300">{skill.name}</span>
              <span className="text-gray-500 font-mono text-xs">{skill.level}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text inline-block mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-accent-cyan mx-auto rounded" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.title} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
