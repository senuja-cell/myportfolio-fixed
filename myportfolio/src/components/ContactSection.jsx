import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-foreground text-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-background/50">
            Get In Touch
          </span>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-black leading-tight mt-2 text-background">
            Let's
            <br />
            <span className="text-beige-300">Connect</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-background/70 text-lg leading-relaxed">
              I'm currently seeking a Software Engineering internship. If you have an opportunity or
              just want to say hello, my inbox is always open!
            </p>
            <div className="flex items-center gap-3 text-background/70">
              <MapPin size={16} />
              <span>Matara, Sri Lanka</span>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="mailto:senuja@example.com"
                className="flex items-center gap-2 bg-background/10 hover:bg-background/20 border border-background/20 rounded-full px-5 py-2.5 text-sm font-medium transition-all"
              >
                <Mail size={16} /> Email Me
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-background/10 hover:bg-background/20 border border-background/20 rounded-full px-5 py-2.5 text-sm font-medium transition-all"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-background/10 hover:bg-background/20 border border-background/20 rounded-full px-5 py-2.5 text-sm font-medium transition-all"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background/10 border border-background/20 rounded-2xl p-8"
          >
            <h3 className="font-heading font-bold text-xl mb-6 text-background">Quick Info</h3>
            <div className="space-y-4 text-sm">
              {[
                { label: 'Status', value: 'Seeking Internship', dot: true },
                { label: 'Education', value: 'IIT / Univ. of Westminster' },
                { label: 'Year', value: '2nd Year CS' },
                { label: 'Languages', value: 'English, Sinhala' },
                { label: 'Location', value: 'Matara, Sri Lanka' },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`flex justify-between pb-3 ${i < 4 ? 'border-b border-background/10' : ''}`}
                >
                  <span className="text-background/50">{item.label}</span>
                  <span className="font-medium flex items-center gap-2">
                    {item.dot && (
                      <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse" />
                    )}
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4 text-background/40 text-xs"
        >
          <span>© 2025 Senuja Ranmith. All rights reserved.</span>
          <span>Built with React · Designed with ♥</span>
        </motion.div>
      </div>
    </section>
  );
}
