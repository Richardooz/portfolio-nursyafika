import { useEffect, useRef, useState } from 'react';
import { Code2, ClipboardList, Languages, Zap } from 'lucide-react';

const skillCategories = [
  {
    title: 'Administrative & Tools',
    icon: ClipboardList,
    skills: [
      { name: 'Data Entry & Documentation', level: 92 },
      { name: 'Project Coordination', level: 90 },
      { name: 'Stakeholder Management', level: 85 },
      { name: 'Notion', level: 90 },
      { name: 'Trello', level: 88 },
      { name: 'Microsoft Office', level: 90 },
      { name: 'Canva', level: 80 },
    ],
    color: 'cyan',
  },
  {
    title: 'Technical Skills',
    icon: Code2,
    skills: [
      { name: 'Python', level: 80 },
      { name: 'MySQL', level: 75 },
      { name: 'SIEM & SOC', level: 75 },
      { name: 'Network Security', level: 70 },
      { name: 'GNS3', level: 70 },
    ],
    color: 'green',
  },
  {
    title: 'Languages',
    icon: Languages,
    skills: [
      { name: 'Indonesian', level: 100, note: 'Native' },
      { name: 'English', level: 80, note: 'Professional' },
      { name: 'Malay', level: 60, note: 'Conversational' },
      { name: 'Mandarin', level: 40, note: 'Writing' },
    ],
    color: 'purple',
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('visible');
                el.classList.add('animate-fade-in-up');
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
      bg: 'bg-cyber-green',
      bgLight: 'bg-cyber-green/10',
      text: 'text-cyber-green',
      border: 'border-cyber-green/30',
    },
    cyan: {
      bg: 'bg-cyber-cyan',
      bgLight: 'bg-cyber-cyan/10',
      text: 'text-cyber-cyan',
      border: 'border-cyber-cyan/30',
    },
    purple: {
      bg: 'bg-purple-500',
      bgLight: 'bg-purple-500/10',
      text: 'text-purple-400',
      border: 'border-purple-400/30',
    },
  };

  return (
    <section id="skills" className="section-padding relative overflow-hidden" ref={sectionRef}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-transparent to-gray-900/50" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <div className="mb-16 animate-on-scroll">
          <div className="flex items-center gap-4 mb-4">
            <Zap className="w-5 h-5 text-yellow-400" />
            <span className="text-gray-500 text-sm font-mono tracking-wider uppercase">My Toolkit</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            const colors = colorClasses[category.color];

            return (
              <div key={categoryIndex} className="animate-on-scroll" style={{ transitionDelay: `${categoryIndex * 150}ms` }}>
                <div className="glass-card p-6 h-full">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-8">
                    <div className={`w-12 h-12 rounded-xl ${colors.bgLight} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                  </div>

                  {/* Skills with progress bars */}
                  <div className="space-y-5">
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className="group cursor-default"
                        onMouseEnter={() => setHoveredSkill(`${categoryIndex}-${skillIndex}`)}
                        onMouseLeave={() => setHoveredSkill(null)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">
                            {skill.name}
                          </span>
                          <span className={`text-xs font-mono ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                            {skill.note || `${skill.level}%`}
                          </span>
                        </div>

                        {/* Progress bar */}
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${colors.bg} rounded-full transition-all duration-1000 ease-out`}
                            style={{
                              width: isVisible ? `${skill.level}%` : '0%',
                              transitionDelay: `${(categoryIndex * 200) + (skillIndex * 100)}ms`
                            }}
                          >
                            {/* Shimmer effect on hover */}
                            {hoveredSkill === `${categoryIndex}-${skillIndex}` && (
                              <div className="h-full w-full animate-shimmer" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick skill pills */}
        <div className="mt-12 animate-on-scroll">
          <div className="text-center mb-6">
            <span className="text-gray-500 text-sm">Quick Overview</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {['Data Entry', 'Documentation', 'Project Coordination', 'Event Management', 'Stakeholder Relations', 'Cybersecurity'].map((skill, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-white/5 rounded-xl text-sm text-gray-400 border border-white/5
                         hover:bg-cyber-cyan/10 hover:text-cyber-cyan hover:border-cyber-cyan/30 transition-all duration-300 cursor-default
                         hover:scale-105 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
