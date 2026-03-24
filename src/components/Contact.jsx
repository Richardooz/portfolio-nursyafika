import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, Send, Linkedin, Github, Instagram, Coffee, MessageSquare, Sparkles } from 'lucide-react';

export default function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('visible');
                el.classList.add('animate-fade-in-up');
              }, i * 100);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert('Thank you for your message! I will get back to you soon. ✨');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden" ref={sectionRef}>
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/5 mb-6">
            <Coffee className="w-4 h-4 text-yellow-400" />
            <span className="text-gray-400 text-sm">Let's grab a virtual coffee</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            I'm always excited to connect with like-minded individuals.
            Whether it's about cybersecurity, project ideas, or just a friendly chat!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info - 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact cards */}
            <div className="space-y-4 animate-on-scroll">
              <a
                href="mailto:nursyafikawahyuni30@gmail.com"
                className="glass-card p-5 flex items-center gap-4 group hover:border-cyber-green/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-cyber-green/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-cyber-green" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-white font-medium truncate group-hover:text-cyber-green transition-colors">
                    nursyafikawahyuni30@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+6289643487598"
                className="glass-card p-5 flex items-center gap-4 group hover:border-cyber-cyan/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-cyber-cyan/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-cyber-cyan" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-white font-medium group-hover:text-cyber-cyan transition-colors">
                    +62 896-4348-7598
                  </p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="animate-on-scroll">
              <p className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                Connect with me
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/nursyafikawahyuni', color: 'blue', label: 'LinkedIn' },
                  { icon: Github, href: '#', color: 'gray', label: 'GitHub' },
                  { icon: Instagram, href: '#', color: 'pink', label: 'Instagram' },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative w-14 h-14 rounded-xl bg-gray-800/50 border border-white/5 flex items-center justify-center
                             text-gray-400 transition-all duration-300 magnetic
                             ${social.color === 'blue' ? 'hover:bg-blue-500/10 hover:border-blue-400/30 hover:text-blue-400' : ''}
                             ${social.color === 'gray' ? 'hover:bg-white/10 hover:border-white/30 hover:text-white' : ''}
                             ${social.color === 'pink' ? 'hover:bg-pink-500/10 hover:border-pink-400/30 hover:text-pink-400' : ''}`}
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <social.icon className="w-5 h-5" />
                    {/* Tooltip */}
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 rounded text-xs text-white
                                   opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Fun CTA */}
            <div className="animate-on-scroll">
              <div className="glass-card p-6 border-dashed border-2 border-white/10">
                <div className="flex items-start gap-4">
                  <MessageSquare className="w-8 h-8 text-cyber-cyan flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium mb-1">Open to opportunities!</p>
                    <p className="text-gray-500 text-sm">
                      Currently looking for administrative, data entry, or project coordination roles. Also open to tech-related positions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - 3 columns */}
          <div className="lg:col-span-3 animate-on-scroll">
            <div className="glass-card p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-500 text-sm font-mono ml-2">send_message.js</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400">
                      Your Name <span className="text-cyber-green">*</span>
                    </label>
                    <div className={`relative transition-all duration-300 ${focusedField === 'name' ? 'scale-[1.02]' : ''}`}>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full px-4 py-3 bg-gray-800/50 border-2 border-gray-700/50 rounded-xl text-white placeholder-gray-600
                                 focus:outline-none focus:border-cyber-green focus:bg-gray-800 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400">
                      Your Email <span className="text-cyber-green">*</span>
                    </label>
                    <div className={`relative transition-all duration-300 ${focusedField === 'email' ? 'scale-[1.02]' : ''}`}>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full px-4 py-3 bg-gray-800/50 border-2 border-gray-700/50 rounded-xl text-white placeholder-gray-600
                                 focus:outline-none focus:border-cyber-green focus:bg-gray-800 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400">
                    Message <span className="text-cyber-green">*</span>
                  </label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'message' ? 'scale-[1.01]' : ''}`}>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-gray-800/50 border-2 border-gray-700/50 rounded-xl text-white placeholder-gray-600
                               focus:outline-none focus:border-cyber-green focus:bg-gray-800 transition-all resize-none"
                      placeholder="Hi, I'd like to discuss..."
                    />
                  </div>
                  <p className="text-xs text-gray-600 text-right">{formData.message.length}/500</p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full relative inline-flex items-center justify-center gap-3 px-8 py-4 overflow-hidden
                           rounded-xl bg-gradient-to-r from-cyber-green to-emerald-500 text-cyber-darker font-bold
                           transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,136,0.4)]
                           disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-cyber-darker/30 border-t-cyber-darker rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 pt-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Nursyafika Wahyuni. All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  );
}
