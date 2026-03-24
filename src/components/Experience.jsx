import { useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react';

const experiences = [
  {
    title: 'Personal Assistant to Project Manager',
    company: 'Remote Position',
    period: 'Jan 2025 - Oct 2025',
    description:
      'Orchestrated 5-10 comprehensive project schedules weekly for cross-functional teams. Streamlined project documentation and managed resource allocation using Notion and email.',
    highlights: ['5-10 projects/week', 'Cross-functional', 'Notion & Email'],
    type: 'remote',
    color: 'green',
  },
  {
    title: 'Liaison Officer (LO)',
    subtitle: 'BIMTEK Badan Gizi Nasional',
    company: 'KEREN Event Organizer',
    period: '2025',
    description:
      'Served as the primary point of contact for government officials, orchestrating on-site event logistics and facilitating critical communication for VIP guests.',
    highlights: ['VIP Management', 'Event Logistics', 'Government Officials'],
    type: 'onsite',
    color: 'cyan',
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('visible');
                el.classList.add('animate-fade-in-up');
              }, i * 200);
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

  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-gradient-to-b from-transparent via-gray-900/30 to-transparent" ref={sectionRef}>
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-on-scroll">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-gray-500 text-sm font-mono tracking-wider uppercase">What I've Done</span>
            <div className="flex-1 h-px bg-gradient-to-r from-gray-700 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Professional <span className="text-gradient">Experience</span>
          </h2>
        </div>

        {/* Experience cards - stacked with offset */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="animate-on-scroll"
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div
                className={`glass-card p-8 relative group tilt-card overflow-hidden
                  ${index === 0 ? 'lg:ml-0 lg:mr-12' : 'lg:ml-12 lg:mr-0'}`}
              >
                {/* Side accent */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl transition-all duration-300
                    ${exp.color === 'green'
                      ? 'bg-cyber-green group-hover:shadow-[0_0_20px_rgba(0,255,136,0.5)]'
                      : 'bg-cyber-cyan group-hover:shadow-[0_0_20px_rgba(0,212,255,0.5)]'
                    }`}
                />

                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0
                    ${exp.color === 'green' ? 'bg-cyber-green/10' : 'bg-cyber-cyan/10'}
                    group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Briefcase className={`w-7 h-7 ${exp.color === 'green' ? 'text-cyber-green' : 'text-cyber-cyan'}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                          {exp.title}
                        </h3>
                        {exp.subtitle && (
                          <p className={`${exp.color === 'green' ? 'text-cyber-green' : 'text-cyber-cyan'} font-medium mt-1`}>
                            {exp.subtitle}
                          </p>
                        )}
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium
                          ${exp.type === 'remote'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          }`}
                      >
                        {exp.type === 'remote' ? '🏠 Remote' : '📍 On-site'}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-gray-400 leading-relaxed">{exp.description}</p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-lg text-sm text-gray-400 border border-white/5
                                   hover:bg-white/10 hover:text-white transition-colors cursor-default"
                        >
                          <ArrowRight className="w-3 h-3" />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover gradient */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
                  ${exp.color === 'green'
                    ? 'bg-gradient-to-r from-cyber-green/5 to-transparent'
                    : 'bg-gradient-to-r from-cyber-cyan/5 to-transparent'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
