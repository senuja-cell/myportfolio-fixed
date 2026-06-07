import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Heart } from 'lucide-react';
import ContactSection from '@/components/ContactSection';

const timeline = [
  {
    year: '2023 – Present',
    title: 'BSc Computer Science',
    org: 'IIT / University of Westminster',
    description: 'Studying core CS fundamentals including OOP, data structures, algorithms, databases, and software engineering principles.',
    icon: GraduationCap,
  },
  {
    year: '2024',
    title: 'PROVIDER+ Project',
    org: 'Group Project',
    description: 'Led frontend development of a service-platform mobile app with geolocation features and bilingual support.',
    icon: Briefcase,
  },
  {
    year: '2023',
    title: 'Started Programming Journey',
    org: 'Self-taught + University',
    description: 'Built first full projects in Java and JavaScript, discovering a passion for clean, user-focused software.',
    icon: Heart,
  },
];

const interests = [
  'Full-Stack Development',
  'Mobile Apps',
  'UI/UX Design',
  'Data Analysis',
  'Open Source',
  'Blender & 3D',
];

export default function About() {
  return (
    <main className="min-h-screen bg-background pt-28 pb-0">
      <div className="max-w-5xl mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
            Get to Know Me
          </span>
          <h1 className="font-heading text-[clamp(3rem,8vw,6rem)] font-black leading-tight mt-2">
            About Me
          </h1>
        </motion.div>

        {/* Bio + Quick Facts */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            <p className="text-foreground/80 text-lg leading-relaxed">
              Hi, I'm <strong className="text-foreground">Senuja Ranmith</strong> — a Computer Science undergraduate
              at IIT / University of Westminster, based in Matara, Sri Lanka.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I love building software that actually solves problems. Whether it's a mobile platform,
              a data tool, or a fun web project, I care about clean code, thoughtful design, and the
              impact the final product makes.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I'm currently in my 2nd year and actively seeking a Software Engineering internship to
              grow my skills in a real-world environment.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground pt-2">
              <MapPin size={16} />
              <span className="text-sm">Matara, Sri Lanka</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl border border-border p-6 space-y-4"
          >
            <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
              Quick Facts
            </h3>
            {[
              { label: 'Status', value: 'Seeking Internship', dot: true },
              { label: 'Education', value: 'IIT / Univ. of Westminster' },
              { label: 'Year', value: '2nd Year CS' },
              { label: 'Location', value: 'Matara, Sri Lanka' },
              { label: 'Languages', value: 'English, Sinhala' },
            ].map((item) => (
              <div key={item.label} className="flex justify-between border-b border-border pb-3 last:border-0 last:pb-0 text-sm">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium flex items-center gap-1.5">
                  {item.dot && (
                    <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse" />
                  )}
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <h2 className="font-heading font-black text-2xl mb-6">Interests</h2>
          <div className="flex flex-wrap gap-3">
            {interests.map((item) => (
              <span
                key={item}
                className="bg-beige-200 border border-beige-300 rounded-full px-5 py-2 text-sm font-medium text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-24"
        >
          <h2 className="font-heading font-black text-2xl mb-10">Timeline</h2>
          <div className="space-y-8 relative before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-border">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="flex gap-6 pl-14 relative"
              >
                <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-foreground flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-background" />
                </div>
                <div>
                  <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                    {item.year}
                  </span>
                  <h3 className="font-heading font-bold text-lg mt-0.5">{item.title}</h3>
                  <p className="text-sm text-accent font-medium mb-2">{item.org}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <ContactSection />
    </main>
  );
}
