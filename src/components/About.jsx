import { useEffect, useRef } from 'react';
import { GraduationCap, Sparkles, Quote } from 'lucide-react';

export default function About() {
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

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={sectionRef}>
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyber-green/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header - asymmetric */}
        <div className="mb-16 animate-on-scroll">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyber-green animate-pulse" />
              <div className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse delay-100" />
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse delay-200" />
            </div>
            <span className="text-gray-500 text-sm font-mono tracking-wider uppercase">Get to know me</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-white">About </span>
            <span className="text-gradient relative inline-block">
              Me
              <Sparkles className="absolute -top-2 -right-6 w-5 h-5 text-yellow-400 animate-pulse" />
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Bio Card - takes 3 columns */}
          <div className="lg:col-span-3 animate-on-scroll">
            <div className="glass-card p-8 md:p-10 relative overflow-hidden group tilt-card">
              {/* Quote decoration */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-cyber-green/10 group-hover:text-cyber-green/20 transition-colors" />

              <p className="text-lg md:text-xl text-gray-300 leading-relaxed relative z-10">
                <span className="text-cyber-green text-3xl font-serif leading-none">"</span>
                A detail-oriented <span className="text-white font-medium">Administrative Professional</span> and
                Informatics Engineering student with strong capabilities in project coordination, data entry, and cross-functional team support.
              </p>

              <p className="text-gray-400 leading-relaxed mt-6">
                Experienced in managing <span className="text-cyber-cyan">comprehensive project schedules</span>,
                streamlining documentation workflows, and coordinating with <span className="text-purple-400">VIP stakeholders</span>.
                Also passionate about <span className="text-cyber-cyan">cybersecurity</span> with hands-on experience in SIEM and network security projects.
              </p>

              {/* Bottom accent */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-cyber-cyan" />
                  <span className="text-sm text-gray-500">Admin + Tech</span>
                </div>
                <div className="text-xs font-mono text-gray-600">2024 - Present</div>
              </div>
            </div>
          </div>

          {/* Education Card - takes 2 columns */}
          <div className="lg:col-span-2 animate-on-scroll">
            <div className="glass-card p-8 h-full relative group tilt-card hover:border-cyber-cyan/30 transition-colors">
              {/* Icon with animation */}
              <div className="mb-6">
                <div className="relative inline-block">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-cyan/20 to-purple-500/20 flex items-center justify-center
                                group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="w-8 h-8 text-cyber-cyan" />
                  </div>
                  <div className="absolute -inset-2 border border-dashed border-cyber-cyan/20 rounded-2xl animate-[rotateSlow_10s_linear_infinite]" />
                </div>
              </div>

              <h3 className="text-sm font-mono text-cyber-cyan uppercase tracking-wider mb-3">Education</h3>

              <h4 className="text-xl font-bold text-white mb-2">
                Bachelor Degree in Informatic Engineering
              </h4>

              <p className="text-gray-400 mb-4">
                Batam State Polytechnic
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-gray-800/50 rounded-xl text-sm text-gray-400 border border-white/5">
                  2024 - Present
                </span>
                <span className="px-4 py-2 bg-cyber-green/10 rounded-xl text-sm text-cyber-green font-semibold border border-cyber-green/20
                               animate-pulse-glow">
                  GPA: 3.90/4.00
                </span>
              </div>

              {/* Fun element */}
              <div className="absolute bottom-4 right-4 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                🎓
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
