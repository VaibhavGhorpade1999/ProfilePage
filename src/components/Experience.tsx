import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: 'AI/ML Engineer',
    company: 'Atlas Systems Pvt. Ltd',
    location: 'Bangalore, IN',
    period: 'June 2023 - Present',
    color: '#06b6d4',
    highlights: [
      {
        title: 'AI-Powered Provider Validation System',
        description: 'Designed an AI-powered healthcare provider validation system from recorded conversations. Leveraged Deepgram for transcription and fine-tuned GPT-4o for AI-driven validation, achieving 96% field-level accuracy. Automated 78% of QA checks, reducing back-office workload by 65%.',
        tools: ['Deepgram Nova-2', 'GPT-4o', 'Flask', 'Azure Blob', 'PyTorch'],
      },
      {
        title: 'FGD Video Analytics Chatbot',
        description: 'Built a smart AI assistant to analyze and retrieve video snippets from focused group discussions. Implemented a LangChain-powered RAG pipeline with multiple agents (Scraping, PDF, Excel, DB) for dynamic intent handling.',
        tools: ['LangChain', 'OpenAI', 'Azure Cosmos DB', 'Azure AI Search', 'RAG'],
      },
      {
        title: 'AI-Driven IVR Navigation System',
        description: 'Developed an AI-powered IVR navigation system for provider credential verification. Integrated Twilio Media Streams with GPT-4o for dynamic decision making, reducing call handling time by 90%.',
        tools: ['Twilio', 'Whisper-1', 'GPT-4o', 'FastAPI', 'WebSocket'],
      },
      {
        title: 'Automated Data Extraction Pipeline',
        description: 'Created an automated extraction pipeline for Invoices, Lab Reports, and MFR Reports using Azure Document Intelligence. Deployed as Azure Functions for automated email processing.',
        tools: ['Azure Document Intelligence', 'Azure Functions', 'CI/CD', 'DevOps'],
      },
      {
        title: 'PPE Compliance Detection System',
        description: 'Developed a real-time PPE compliance detection system using YOLOv8 with 92% accuracy, identifying 8+ classes at 25+ FPS. Exported to ONNX for platform-agnostic deployment with GPU acceleration.',
        tools: ['YOLOv8', 'PyTorch', 'OpenCV', 'ONNX', 'CUDA'],
      },
      {
        title: 'HR Policy Chatbot',
        description: 'Built a RAG-based question-answering system for HR handbook queries using GPT-4o with Chroma DB for semantic search and fine-tuned retrieval parameters.',
        tools: ['OpenAI', 'LangChain', 'Pinecone', 'Flask', 'React'],
      },
    ],
  },
  {
    role: 'Machine Data Analyst Intern',
    company: 'Kirloskar Ferrous Industries Ltd',
    location: 'Pune, IN',
    period: 'Dec 2019 - Jan 2020',
    color: '#a855f7',
    highlights: [
      {
        title: 'Process Optimization',
        description: 'Conducted time and motion study in the Foundry and Machining Unit, identifying key inefficiencies and recommending solutions that reduced idle time by 12%.',
        tools: ['Data Analysis', 'Process Engineering'],
      },
      {
        title: 'Production Line Analytics',
        description: 'Collaborated with the industrial engineering team to analyze production line data, optimizing resource allocation and streamlining throughput across multiple operations.',
        tools: ['Data Analytics', 'Resource Optimization'],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-14"
        >
          <div className="w-1 h-12 bg-accent-cyan rounded" />
          <div>
            <h2 className="text-4xl md:text-5xl font-bold">CAREER IMPACT</h2>
            <p className="text-gray-400 text-sm font-mono mt-2">Professional Experience</p>
          </div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[18px] md:left-[26px] top-0 bottom-0 w-px bg-white/10" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative pl-14 md:pl-16 mb-14 last:mb-0"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-[12px] md:left-[20px] top-3 w-3.5 h-3.5 rounded-full border-2"
                style={{ borderColor: exp.color, backgroundColor: exp.color, boxShadow: `0 0 16px ${exp.color}50` }}
              />

              {/* Experience card */}
              <div className="glass-card rounded-2xl p-7 md:p-8">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pb-4 border-b border-white/5">
                  <div>
                    <h3 className="text-2xl font-bold flex items-center gap-3 mb-1">
                      <Briefcase size={22} style={{ color: exp.color }} />
                      {exp.role}
                    </h3>
                    <p className="text-gray-400 text-base">{exp.company} &middot; {exp.location}</p>
                  </div>
                  <span
                    className="text-xs font-mono px-4 py-1.5 rounded-full border whitespace-nowrap"
                    style={{ borderColor: `${exp.color}40`, color: exp.color }}
                  >
                    {exp.period}
                  </span>
                </div>

                {/* Project highlights */}
                <div className="space-y-5">
                  {exp.highlights.map((h, j) => (
                    <div key={j} className="border-l-2 border-white/10 pl-5 hover:border-l-accent-cyan/40 transition-colors">
                      <h4 className="text-base font-semibold text-white mb-2 flex items-center gap-2">
                        <span style={{ color: exp.color }}>&#9670;</span>
                        {h.title}
                      </h4>
                      <p className="text-sm text-gray-400 leading-relaxed mb-3">{h.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {h.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-white/10 text-gray-500"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
