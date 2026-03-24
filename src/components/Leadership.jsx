import { useEffect, useRef } from 'react';
import { Users, Crown, Mic, Sparkles, TrendingUp } from 'lucide-react';

const activities = [
  {
    title: 'Treasurer',
    organization: 'Nusa Siber IT Community',
    period: '2025',
    description:
      'Directed financial operations and budget management for high-impact IT events including n8n, SDLC, AI Agents, and CTF.',
    icon: Users,
    color: 'green',
    emoji: '💰',
    stats: '4+ Events',
  },
  {
    title: 'President of the Student Council',
    organization: 'Student Body',
    period: '2023 - 2024',
    description: 'Led student body initiatives and oversaw large-scale events.',
    icon: Crown,
    color: 'yellow',
    emoji: '👑',
    stats: '1 Year',
  },
  {
    title: 'Master of Ceremony & Event Coordinator',
    organization: 'Various Events',
    period: '2023 - 2025',
    description:
      'Directed audience engagement for events like the Metamorfosa AI Sharing Session (2025).',
    icon: Mic,
    color: 'purple',
    emoji: '🎤',
    stats: '2+ Years',
  },
];

export default function Leadership() {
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

  const colorClasses = {
    green: {
      bg: 'bg-cyber-green/10',
      text: 'text-cyber-green',
      border: 'group-hover:border-cyber-green/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(0,255,136,0.15)]',
    },
    yellow: {
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-400',
      border: 'group-hover:border-yellow-400/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(250,204,21,0.15)]',
    },
    purple: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-400',
      border: 'group-hover:border-purple-400/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]',
    },
  };

  return (
    <section id="leadership" className="section-padding relative overflow-hidden bg-gradient-to-b from-transparent via-gray-900/30 to-transparent" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-on-scroll">
          <div className="flex items-center gap-4 mb-4">
            <TrendingUp className="w-5 h-5 text-cyber-cyan" />
            <span className="text-gray-500 text-sm font-mono tracking-wider uppercase">Beyond the Code</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Leadership <span className="text-gradient">& Activities</span>
          </h2>
        </div>

        {/* Activities with creative layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            const colors = colorClasses[activity.color];

            return (
              <div
                key={index}
                className="animate-on-scroll"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`glass-card p-6 h-full relative group transition-all duration-500 ${colors.border} ${colors.glow}`}>
                  {/* Emoji badge - fun element */}
                  <div className="absolute -top-3 -right-3 text-3xl animate-float" style={{ animationDelay: `${index * -2}s` }}>
                    {activity.emoji}
                  </div>

                  {/* Stats badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-mono ${colors.bg} ${colors.text}`}>
                      {activity.stats}
                    </span>
                  </div>

                  {/* Icon with organic shape */}
                  <div className="mb-6 relative">
                    <div className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center
                                  group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <Icon className={`w-8 h-8 ${colors.text}`} />
                    </div>
                    {/* Pulse ring */}
                    <div className={`absolute inset-0 rounded-2xl ${colors.bg} animate-ping opacity-0 group-hover:opacity-50`} />
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-white group-hover:text-gradient transition-all duration-300">
                      {activity.title}
                    </h3>

                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${colors.text}`}>{activity.organization}</span>
                      <span className="text-gray-600">·</span>
                      <span className="text-sm text-gray-500">{activity.period}</span>
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed pt-2">{activity.description}</p>
                  </div>

                  {/* Bottom decorative line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/5 to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Fun fact */}
        <div className="mt-12 text-center animate-on-scroll">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 rounded-2xl border border-white/5">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <span className="text-gray-400 text-sm">
              <span className="text-white font-medium">3+</span> years of leadership experience across different domains
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
