import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-background px-6">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-beige-300/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm font-body font-medium tracking-widest text-muted-foreground uppercase mb-6"
        >
          Software Engineer · Sri Lanka
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading font-black leading-[0.9] mb-8"
        >
          <span className="block text-[clamp(3.5rem,12vw,9rem)] text-foreground">Senuja</span>
          <span className="block text-[clamp(1.5rem,5vw,3.5rem)] font-light font-body text-muted-foreground tracking-wide">
            Computer Science
          </span>
          <span className="block text-[clamp(3.5rem,12vw,9rem)] text-foreground">Ranmith</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-muted-foreground font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-12"
        >
          A passionate CS undergraduate building real-world solutions through clean code, thoughtful design, and collaborative spirit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="/projects"
            className="bg-foreground text-background rounded-full px-8 py-3 font-semibold text-sm tracking-wide hover:bg-accent transition-all"
          >
            View My Work
          </a>
          <a
            href="/about"
            className="border border-foreground text-foreground rounded-full px-8 py-3 font-semibold text-sm tracking-wide hover:bg-foreground hover:text-background transition-all"
          >
            About Me
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}