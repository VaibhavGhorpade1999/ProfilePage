import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Zap } from 'lucide-react';

const projects = [
  {
    title: 'AI Provider Validation',
    tagline: 'Healthcare AI Automation',
    description: 'AI-powered healthcare provider validation system processing recorded conversations between call agents and providers. Uses Deepgram transcription and fine-tuned GPT-4o for entity extraction and validation tasks.',
    achievements: ['96% field-level accuracy', '78% QA checks automated', '65% workload reduction'],
    tools: ['Deepgram Nova-2', 'GPT-4o', 'Flask', 'Azure Blob', 'PyTorch'],
    metric: { value: '96%', label: 'Accuracy' },
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'FGD Video Analytics Bot',
    tagline: 'Multi-Agent RAG System',
    description: 'Smart AI assistant that analyzes and retrieves video snippets from focused group discussions. Features a LangChain-powered RAG pipeline with Scraping, PDF, Excel, and DB agents for dynamic intent handling.',
    achievements: ['Multi-agent architecture', 'Real-time video retrieval', 'Context-aware responses'],
    tools: ['LangChain', 'OpenAI', 'Azure Cosmos DB', 'Azure AI Search', 'RAG'],
    metric: { value: '4+', label: 'AI Agents' },
    gradient: 'from-purple-500 to-cyan-500',
  },
  {
    title: 'AI-Driven IVR Navigation',
    tagline: 'Telecom AI Automation',
    description: 'AI-powered IVR navigation system for provider credential verification. Integrates Twilio Media Streams with GPT-4o for dynamic decision-making and automated machine detection.',
    achievements: ['90% call time reduction', 'Automated IVR navigation', 'Real-time decision making'],
    tools: ['Twilio', 'Whisper-1', 'GPT-4o', 'FastAPI', 'WebSocket'],
    metric: { value: '90%', label: 'Time Saved' },
    gradient: 'from-teal-500 to-emerald-500',
  },
  {
    title: 'PPE Compliance Detection',
    tagline: 'Computer Vision Safety System',
    description: 'Real-time PPE compliance detection system using YOLOv8 identifying masks, gloves, and gowns from live video feeds at 25+ FPS. Exported to ONNX with GPU acceleration via CUDA.',
    achievements: ['92% detection accuracy', '25+ FPS real-time', '8+ PPE classes', '75% inspection reduction'],
    tools: ['YOLOv8', 'PyTorch', 'OpenCV', 'ONNX', 'CUDA'],
    metric: { value: '92%', label: 'mAP Score' },
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Automated Data Extraction',
    tagline: 'Document Intelligence Pipeline',
    description: 'Automated extraction pipeline for Invoices, Lab Reports, and MFR Reports using Azure Document Intelligence. Deployed as time-triggered Azure Functions for automated email processing and structured output.',
    achievements: ['Multi-format support', 'Automated email processing', 'Structured data output'],
    tools: ['Azure Doc Intelligence', 'Azure Functions', 'Python', 'CI/CD'],
    metric: { value: '3+', label: 'Doc Types' },
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'HR Policy Chatbot',
    tagline: 'Enterprise RAG Application',
    description: 'Advanced question-answering system for HR handbook queries using Retrieval-Augmented Generation. Integrates GPT-4o with Chroma DB for semantic search with fine-tuned retrieval parameters.',
    achievements: ['Context-aware answers', 'Semantic search', 'Production-ready API'],
    tools: ['OpenAI', 'LangChain', 'Pinecone', 'Flask', 'React'],
    metric: { value: 'RAG', label: 'Architecture' },
    gradient: 'from-emerald-500 to-teal-500',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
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
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="glass-card rounded-2xl p-8 h-full flex flex-col">
        {/* Header with metric */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-xs font-mono text-gray-500 mb-1.5 tracking-wider uppercase">{project.tagline}</p>
            <h3 className={`text-2xl font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
              {project.title}
            </h3>
          </div>
          <div className="text-right ml-4 flex-shrink-0">
            <div className={`text-3xl font-bold font-mono bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
              {project.metric.value}
            </div>
            <div className="text-[11px] font-mono text-gray-500">{project.metric.label}</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed mb-5">{project.description}</p>

        {/* Achievements */}
        <div className="space-y-2 mb-6">
          {project.achievements.map((a) => (
            <div key={a} className="flex items-center gap-2.5 text-sm text-gray-300">
              <Zap size={14} className="text-accent-cyan flex-shrink-0" />
              {a}
            </div>
          ))}
        </div>

        {/* Tech tags pushed to bottom */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-gray-400 hover:border-accent-cyan/30 hover:text-accent-cyan transition-colors"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text inline-block mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-accent-cyan mx-auto rounded mb-4" />
          <p className="text-gray-400 text-sm font-mono">Real-world AI systems I've built and deployed</p>
        </motion.div>

        {/* 2-column grid layout */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* View more CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://www.linkedin.com/in/vaibhav-ghorpade-743477154"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass-card rounded-full font-mono text-sm text-accent-cyan hover:border-accent-cyan/40 transition-all"
          >
            <ExternalLink size={16} />
            View More on LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
