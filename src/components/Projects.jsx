import { useEffect, useRef, useState } from 'react';
import { Shield, Code, ClipboardCheck, ExternalLink, Folder, Terminal } from 'lucide-react';

const projects = [
  {
    title: 'SIEM & SOC Engineering',
    subtitle: 'Security Information And Event Management',
    description:
      'Architected "Looma," a catalog website to simulate user activities. Configured RBAC on the Wazuh Dashboard for SOC tiers and deployed a Honeypot within a DMZ environment.',
    icon: Shield,
    tags: ['SIEM', 'Wazuh', 'RBAC', 'Honeypot', 'DMZ'],
    color: 'green',
    featured: true,
  },
  {
    title: 'Port Scanner Application',
    subtitle: 'Python-Based on GNS3',
    description:
      'Engineered a functional Port Scanner using Python to identify network vulnerabilities and designed a Caesar cipher algorithm.',
    icon: Terminal,
    tags: ['Python', 'GNS3', 'Network Security', 'Cryptography'],
    color: 'cyan',
    featured: false,
  },
  {
    title: 'SASTRA',
    subtitle: 'Static Application Security Testing',
    description:
      'Coordinated critical project milestones, authored funding proposals, and tracked team tasks via Trello.',
    icon: ClipboardCheck,
    tags: ['SAST', 'Project Management', 'Trello', 'Risk Assessment'],
    color: 'purple',
    featured: false,
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('visible');
                el.classList.add('animate-scale-in');
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const colorClasses = {
    green: {
      bg: 'bg-cyber-green/10',
      text: 'text-cyber-green',
      border: 'border-cyber-green/30',
      glow: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.2)]',
    },
    cyan: {
      bg: 'bg-cyber-cyan/10',
      text: 'text-cyber-cyan',
      border: 'border-cyber-cyan/30',
      glow: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.2)]',
    },
    purple: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-400',
      border: 'border-purple-400/30',
      glow: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]',
    },
  };

  return (
    <section id="projects" className="section-padding relative overflow-hidden" ref={sectionRef}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-cyber-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-cyber-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <div className="mb-16 animate-on-scroll">
          <div className="flex items-center gap-4 mb-4">
            <Folder className="w-5 h-5 text-cyber-green" />
            <span className="text-gray-500 text-sm font-mono tracking-wider uppercase">Featured Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Technical <span className="text-gradient">Projects</span>
          </h2>
        </div>

        {/* Projects Grid - Bento style */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Featured project - spans full width on mobile, left column on desktop */}
          <div className="md:row-span-2 animate-on-scroll">
            <div
              className={`glass-card p-8 h-full relative group overflow-hidden transition-all duration-500 ${colorClasses[projects[0].color].glow}`}
              onMouseEnter={() => setHoveredIndex(0)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Featured badge */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-cyber-green/20 rounded-full text-cyber-green text-xs font-semibold border border-cyber-green/30">
                ⭐ Featured
              </div>

              {/* Icon container with animation */}
              <div className="relative mb-8">
                <div className={`w-20 h-20 rounded-2xl ${colorClasses[projects[0].color].bg} flex items-center justify-center
                              group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <Shield className={`w-10 h-10 ${colorClasses[projects[0].color].text}`} />
                </div>
                {/* Orbiting dot */}
                <div className="absolute -inset-4 animate-[rotateSlow_8s_linear_infinite]">
                  <div className="absolute top-0 left-1/2 w-2 h-2 bg-cyber-green rounded-full" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gradient transition-all duration-300">
                {projects[0].title}
              </h3>
              <p className={`${colorClasses[projects[0].color].text} font-medium mb-4`}>
                {projects[0].subtitle}
              </p>

              <p className="text-gray-400 leading-relaxed mb-8">{projects[0].description}</p>

              {/* Tags with stagger animation on hover */}
              <div className="flex flex-wrap gap-2">
                {projects[0].tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300
                      ${colorClasses[projects[0].color].bg} ${colorClasses[projects[0].color].text}
                      border ${colorClasses[projects[0].color].border}
                      ${hoveredIndex === 0 ? 'hover:scale-105' : ''}`}
                    style={{
                      transitionDelay: hoveredIndex === 0 ? `${i * 50}ms` : '0ms'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Background pattern */}
              <div className="absolute bottom-0 right-0 w-48 h-48 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <rect width="1" height="1" fill="currentColor" className="text-cyber-green" />
                  </pattern>
                  <rect width="100" height="100" fill="url(#grid)" />
                </svg>
              </div>
            </div>
          </div>

          {/* Other projects */}
          {projects.slice(1).map((project, index) => {
            const Icon = project.icon;
            const colors = colorClasses[project.color];
            const actualIndex = index + 1;

            return (
              <div key={actualIndex} className="animate-on-scroll">
                <div
                  className={`glass-card p-6 h-full relative group overflow-hidden transition-all duration-500 ${colors.glow}`}
                  onMouseEnter={() => setHoveredIndex(actualIndex)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center
                                  group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <button className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-500
                                     hover:bg-white/10 hover:text-white transition-all group/btn">
                      <ExternalLink className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                    </button>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className={`${colors.text} text-sm font-medium mb-3`}>{project.subtitle}</p>

                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium ${colors.bg} ${colors.text}`}
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-gray-500">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
