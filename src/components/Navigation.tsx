import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const navItems = ['Home', 'Experience', 'Projects', 'Skills', 'Awards', 'Contact'];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.toLowerCase());
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[rgba(5,5,5,0.92)] backdrop-blur-xl shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-wider font-mono">
          VAIBHAV<span className="text-accent-cyan">.AI</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-mono tracking-wider transition-colors relative pb-1 ${
                activeSection === item.toLowerCase()
                  ? 'text-accent-cyan'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.toUpperCase()}
              {activeSection === item.toLowerCase() && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan rounded" />
              )}
            </a>
          ))}
          <a
            href="/Vaibhav_Ghorpade_Resume.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 border border-accent-cyan text-accent-cyan rounded-full text-sm font-mono hover:bg-accent-cyan hover:text-black transition-all"
          >
            <Download size={14} />
            RESUME
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[rgba(5,5,5,0.95)] backdrop-blur-xl border-t border-white/10 px-6 py-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className={`block text-sm font-mono tracking-wider ${
                activeSection === item.toLowerCase() ? 'text-accent-cyan' : 'text-gray-400'
              }`}
            >
              {item.toUpperCase()}
            </a>
          ))}
          <a
            href="/Vaibhav_Ghorpade_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2 border border-accent-cyan text-accent-cyan rounded-full text-sm font-mono"
          >
            <Download size={14} />
            RESUME
          </a>
        </div>
      )}
    </nav>
  );
}
