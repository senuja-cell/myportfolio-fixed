import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'PROVIDER+',
    subtitle: 'Service Platform App',
    tags: ['React Native', 'Nest.js', 'AI', 'Geolocation'],
    description:
      'A comprehensive event service platform bridging customers and service providers with smart search, geolocation, and Sinhala language support.',
    colorClass: 'bg-beige-300',
    year: '2024',
  },
  {
    id: 2,
    title: 'Smart Traffic Monitor',
    subtitle: 'Data Analysis Project',
    tags: ['Python', 'Data Analysis', 'Automation'],
    description:
      'Python-powered traffic flow analysis identifying volume spikes and bottlenecks with automated graphical reporting.',
    colorClass: 'bg-accent/10',
    year: '2024',
  },
  {
    id: 3,
    title: 'Tic-Tac-Toe',
    subtitle: 'Web Game Application',
    tags: ['Java', 'JavaScript', 'HTML5', 'CSS3'],
    description:
      'A full-featured browser game with robust state management, victory validation, and stalemate detection — built without external frameworks.',
    colorClass: 'bg-beige-200',
    year: '2023',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-24 px-6 md:px-12 bg-card/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-16"
        >
          <div>
            <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
              Selected Work
            </span>
            <h2 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-black leading-tight mt-2">
              Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
          >
            All Projects <ArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`${project.colorClass} rounded-2xl p-8 border border-border/50 hover:scale-[1.01] transition-transform cursor-pointer group`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-heading font-black text-2xl md:text-3xl mb-1">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.subtitle}</p>
                  <p className="text-foreground/80 text-sm leading-relaxed max-w-lg">{project.description}</p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-background/60 border border-border rounded-full px-3 py-1 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/projects"
                    className="flex items-center gap-1 text-sm font-semibold group-hover:text-accent transition-colors"
                  >
                    View Details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex md:hidden justify-center">
          <Link
            to="/projects"
            className="flex items-center gap-2 text-sm font-medium border border-foreground rounded-full px-6 py-2 hover:bg-foreground hover:text-background transition-all"
          >
            All Projects <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
