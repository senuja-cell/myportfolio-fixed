import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import ContactSection from '@/components/ContactSection';

const projects = [
  {
    id: 1,
    title: 'PROVIDER+',
    subtitle: 'Service Platform App',
    tags: ['React Native', 'Nest.js', 'AI', 'Geolocation'],
    description:
      'A comprehensive event service platform bridging customers and service providers with smart search, geolocation, and Sinhala language support. Features real-time provider matching, review systems, and an AI-assisted recommendation engine.',
    color: 'bg-beige-300',
    year: '2024',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'Smart Traffic Monitor',
    subtitle: 'Data Analysis Project',
    tags: ['Python', 'Data Analysis', 'Automation', 'Matplotlib'],
    description:
      'Python-powered traffic flow analysis tool that identifies volume spikes and bottlenecks from sensor data. Generates automated graphical reports with trend detection and peak-hour predictions.',
    color: 'bg-accent/10',
    year: '2024',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Tic-Tac-Toe',
    subtitle: 'Web Game Application',
    tags: ['Java', 'JavaScript', 'HTML5', 'CSS3'],
    description:
      'A full-featured browser game with robust state management, victory validation, and stalemate detection — built entirely without external frameworks. Supports two-player mode and tracks game history.',
    color: 'bg-beige-200',
    year: '2023',
    status: 'Completed',
  },
];

export default function Projects() {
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
            My Work
          </span>
          <h1 className="font-heading text-[clamp(3rem,8vw,6rem)] font-black leading-tight mt-2">
            Projects
          </h1>
          <p className="text-muted-foreground text-lg mt-4 max-w-xl leading-relaxed">
            A collection of things I've built — from mobile platforms to data tools and web games.
          </p>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-8 mb-24">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`${project.color} rounded-2xl p-8 border border-border/50 hover:scale-[1.01] transition-transform`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                      {project.year}
                    </span>
                    <span className="text-xs bg-background/60 border border-border rounded-full px-2.5 py-0.5 font-medium text-muted-foreground">
                      {project.status}
                    </span>
                  </div>
                  <h2 className="font-heading font-black text-3xl md:text-4xl mb-1">
                    {project.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-4">{project.subtitle}</p>
                  <p className="text-foreground/80 text-sm leading-relaxed max-w-lg">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-background/60 border border-border rounded-full px-3 py-1 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="https://github.com/senuja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold bg-background/60 border border-border rounded-full px-4 py-2 hover:bg-foreground hover:text-background transition-all"
                  >
                    <Github size={14} /> View on GitHub <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ContactSection />
    </main>
  );
}
