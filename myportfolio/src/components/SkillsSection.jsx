import { motion } from 'framer-motion';

const skills = [
  { category: 'Languages', items: ['Java', 'Python', 'TypeScript', 'HTML', 'CSS'] },
  { category: 'Frameworks', items: ['React', 'React Native', 'Next.js', 'Nest.js'] },
  { category: 'Databases', items: ['SQL', 'MongoDB'] },
  { category: 'Tools', items: ['GitHub', 'Figma', 'IntelliJ', 'Blender', 'Google Maps API'] },
];

export default function SkillsSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">What I Work With</span>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-black leading-tight mt-2">
            Technical<br /><span className="text-accent">Stack</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border"
            >
              <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map(skill => (
                  <span
                    key={skill}
                    className="bg-background border border-border rounded-full px-4 py-1.5 text-sm font-medium text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core competencies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 bg-foreground text-background rounded-2xl p-6"
        >
          <h3 className="text-xs font-semibold tracking-widest uppercase text-background/60 mb-4">Core Competencies</h3>
          <div className="flex flex-wrap gap-3">
            {['Time Management', 'Critical Thinking', 'Teamwork', 'Leadership', 'Continuous Learning'].map(c => (
              <span key={c} className="bg-background/10 border border-background/20 rounded-full px-4 py-1.5 text-sm font-medium">
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}