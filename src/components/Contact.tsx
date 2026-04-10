import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

function LinkedinIcon({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'vaibhav99ghorpade@gmail.com',
    href: 'mailto:vaibhav99ghorpade@gmail.com',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'Vaibhav Ghorpade',
    href: 'https://www.linkedin.com/in/vaibhav-ghorpade-743477154',
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7745046077',
    href: 'tel:+917745046077',
    gradient: 'from-emerald-500 to-green-500',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pune, Maharashtra, India',
    href: '#',
    gradient: 'from-purple-500 to-pink-500',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text inline-block mb-4">Let's Connect</h2>
          <div className="w-20 h-1 bg-accent-cyan mx-auto rounded" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, i) => (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-8 text-center group cursor-pointer block"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${method.gradient} flex items-center justify-center mx-auto mb-5 group-hover:rotate-[360deg] transition-transform duration-700`}>
                <method.icon size={24} className="text-white" />
              </div>
              <div className="text-xs font-mono text-gray-500 mb-2 tracking-wider">{method.label}</div>
              <div className="text-sm text-white font-medium break-all">{method.value}</div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-12 md:p-16 text-center"
        >
          <Send size={36} className="text-accent-cyan mx-auto mb-5" />
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Something{' '}
            <span className="gradient-text">Amazing?</span>
          </h3>
          <p className="text-gray-400 max-w-lg mx-auto mb-8 text-base leading-relaxed">
            I'm always open to discussing AI/ML projects, innovative ideas, or opportunities
            to collaborate on building intelligent systems.
          </p>
          <a
            href="mailto:vaibhav99ghorpade@gmail.com"
            className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-mono text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all hover:scale-105"
          >
            <Mail size={18} />
            Get In Touch
          </a>
        </motion.div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-600 font-mono">
            &copy; {new Date().getFullYear()} Vaibhav Ghorpade. Crafted with AI & passion.
          </p>
        </div>
      </div>
    </section>
  );
}
