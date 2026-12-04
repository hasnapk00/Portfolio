import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../data/projects';
import SectionReveal from './SectionReveal';

function SkillBar({ skill, delay, categoryColor }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{ marginBottom: 20 }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-text)' }}>
          {skill.name}
        </span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4 }}
          style={{ fontSize: '0.85rem', color: categoryColor, fontWeight: 600 }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div
        style={{
          width: '100%',
          height: 6,
          borderRadius: 3,
          background: 'rgba(255, 255, 255, 0.06)',
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: delay + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            height: '100%',
            borderRadius: 3,
            background: `linear-gradient(90deg, ${categoryColor}, ${categoryColor}88)`,
            boxShadow: `0 0 12px ${categoryColor}40`,
          }}
        />
      </div>
    </motion.div>
  );
}

const categoryColors = {
  'Programming Languages': '#6c63ff',
  'Backend & Databases': '#00d4aa',
  'Frontend & Dev Tools': '#e040fb',
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionReveal>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--color-accent)',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          Expertise
        </p>
        <h2 className="section-title gradient-text">Skills & Technologies</h2>
        <p className="section-subtitle" style={{ marginBottom: 60 }}>
          Technologies I use to bring ideas to life.
        </p>
      </SectionReveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: 30,
        }}
      >
        {Object.entries(skills).map(([category, list], ci) => (
          <SectionReveal key={category} delay={ci * 0.15}>
            <motion.div
              className="glass"
              whileHover={{
                borderColor: categoryColors[category] + '30',
                boxShadow: `0 10px 40px ${categoryColors[category]}10`,
              }}
              style={{
                borderRadius: 20,
                padding: 32,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: categoryColors[category],
                    boxShadow: `0 0 12px ${categoryColors[category]}60`,
                  }}
                />
                <h3
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-text)',
                  }}
                >
                  {category}
                </h3>
              </div>

              {list.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  delay={si * 0.1}
                  categoryColor={categoryColors[category]}
                />
              ))}
            </motion.div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
