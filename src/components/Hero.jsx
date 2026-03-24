import { useState, useEffect } from 'react';
import { MapPin, Download, Mail, Linkedin, Briefcase, ChevronDown } from 'lucide-react';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const fullText = 'Project Coordinator & Administrative Professional';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Cursor follower glow */}
      <div
        className="cursor-glow hidden lg:block"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      {/* Animated blobs */}
      <div className="blob w-[500px] h-[500px] bg-cyber-green/20 -top-48 -left-48" />
      <div className="blob w-[400px] h-[400px] bg-cyber-cyan/15 -bottom-32 -right-32" style={{ animationDelay: '-4s' }} />
      <div className="blob w-[300px] h-[300px] bg-purple-500/10 top-1/2 left-1/3" style={{ animationDelay: '-2s' }} />

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left content - takes 7 columns */}
          <div className="lg:col-span-7 space-y-8">
            {/* Professional intro badge */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900/60 backdrop-blur-sm rounded-full border border-gray-700/50 text-sm">
                <Briefcase className="w-4 h-4 text-cyber-cyan" />
                <span className="text-gray-400">Open to Work</span>
                <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" />
                <span className="text-white">Administrative & Coordination</span>
              </div>
            </div>

            {/* Name - asymmetric */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
              <p className="text-gray-400 text-lg mb-2 font-light tracking-wide">Hi there, I'm</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-white">Nursyafika</span>
                <br />
                <span className="text-gradient relative">
                  Wahyuni
                  <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8">
                    <path
                      d="M0,4 Q50,0 100,4 T200,4"
                      fill="none"
                      stroke="url(#grad)"
                      strokeWidth="2"
                      className="animate-pulse"
                    />
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00ff88" />
                        <stop offset="100%" stopColor="#00d4ff" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
            </div>

            {/* Typed headline */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
              <p className="text-xl md:text-2xl text-gray-300 font-light">
                {typedText}
                <span className="inline-block w-0.5 h-6 bg-cyber-cyan ml-1 animate-pulse" />
              </p>
              <p className="text-lg text-cyber-cyan/80 mt-2 font-medium">
                Informatics Engineering Student · Cybersecurity Enthusiast
              </p>
            </div>

            {/* Location with custom style */}
            <div className="animate-fade-in-up opacity-0 flex items-center gap-6" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
              <div className="flex items-center gap-2 text-gray-400">
                <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                <MapPin className="w-4 h-4" />
                <span>Batam, Indonesia</span>
              </div>
              <div className="h-4 w-px bg-gray-700" />
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-cyber-green">Available</span>
                <span>for opportunities</span>
              </div>
            </div>

            {/* CTA - more playful */}
            <div className="animate-fade-in-up opacity-0 flex flex-wrap items-center gap-4 pt-4" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
              <a
                href="/cv.pdf"
                download
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-cyber-green text-cyber-darker font-semibold
                         rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,136,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Download className="w-5 h-5 group-hover:animate-bounce" />
                  Download CV
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyber-green to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <button
                onClick={scrollToContact}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl
                         border-2 border-gray-600 text-gray-300 font-semibold overflow-hidden
                         hover:border-cyber-cyan hover:text-white transition-all duration-300"
              >
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Let's Talk
                <div className="absolute inset-0 bg-cyber-cyan/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <a
                href="https://www.linkedin.com/in/nursyafikawahyuni"
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic inline-flex items-center justify-center w-14 h-14 rounded-xl
                         bg-gray-800/50 border border-gray-700 text-gray-400
                         hover:bg-blue-500/10 hover:border-blue-400 hover:text-blue-400 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right - Profile image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="animate-scale-in opacity-0" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
              <div className="relative group">
                {/* Decorative rings */}
                <div className="absolute -inset-4 border border-dashed border-cyber-green/20 rounded-3xl animate-[rotateSlow_20s_linear_infinite]" />
                <div className="absolute -inset-8 border border-dashed border-cyber-cyan/10 rounded-3xl animate-[rotateSlow_30s_linear_infinite_reverse]" />

                {/* Main image container */}
                <div
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden
                           bg-gradient-to-br from-gray-800 to-gray-900
                           border-2 border-gray-700/50
                           hover:scale-105 transition-all duration-500 ease-out
                           hover:shadow-[0_0_40px_rgba(0,255,136,0.4)]
                           hover:border-cyber-green/50
                           group-hover:rotate-2"
                >
                  {/* Profile Image */}
                  <img
                    src="/profile.jpg"
                    alt="Nursyafika Wahyuni"
                    className="w-full h-full object-cover"
                  />

                  {/* Animated gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-darker via-transparent to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Corner accents */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyber-green/50 rounded-tl-lg
                                opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyber-cyan/50 rounded-br-lg
                                opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
                </div>

                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 px-3 py-1.5 bg-cyber-cyan/20 backdrop-blur-sm rounded-lg border border-cyber-cyan/30
                              animate-float text-cyber-cyan text-xs font-medium">
                  Data Entry
                </div>
                <div className="absolute -bottom-4 -left-4 px-3 py-1.5 bg-purple-500/20 backdrop-blur-sm rounded-lg border border-purple-400/30
                              animate-float text-purple-400 text-xs font-medium" style={{ animationDelay: '-3s' }}>
                  Coordinator
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator - more organic */}
        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-cyber-green transition-colors group"
        >
          <span className="text-xs font-mono tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">scroll</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2 group-hover:border-cyber-green transition-colors">
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
}
