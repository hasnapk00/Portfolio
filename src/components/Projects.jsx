import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { projects } from '../data/projects';
import SectionReveal from './SectionReveal';

function ProjectCard({ project, onClick, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [8, -8]);
  const rotateY = useTransform(x, [-150, 150], [-8, 8]);

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <SectionReveal delay={index * 0.1}>
      <motion.div
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        onClick={() => onClick(project)}
        style={{
          perspective: 800,
          cursor: 'pointer',
        }}
        data-cursor-hover
      >
        <motion.div
          className="glass"
          style={{
            rotateX,
            rotateY,
            borderRadius: 20,
            padding: 32,
            height: '100%',
            minHeight: 320,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
            transformStyle: 'preserve-3d',
          }}
          whileHover={{
            borderColor: project.color + '40',
            boxShadow: `0 20px 60px ${project.color}15`,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Accent glow */}
          <div
            style={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 150,
              height: 150,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${project.color}15, transparent)`,
              pointerEvents: 'none',
            }}
          />

          <div>
            <motion.div
              style={{
                fontSize: '3rem',
                marginBottom: 16,
                transform: 'translateZ(30px)',
              }}
            >
              {project.emoji}
            </motion.div>
            <h3
              style={{
                fontSize: '1.4rem',
                fontWeight: 700,
                marginBottom: 8,
                color: 'var(--color-text)',
                fontFamily: 'var(--font-heading)',
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontSize: '0.9rem',
                color: project.color,
                fontWeight: 500,
                marginBottom: 12,
              }}
            >
              {project.subtitle}
            </p>
            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.6,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {project.description}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 8,
              flexWrap: 'wrap',
              marginTop: 20,
            }}
          >
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                style={{
                  fontSize: '0.75rem',
                  padding: '4px 12px',
                  borderRadius: 20,
                  background: `${project.color}15`,
                  color: project.color,
                  fontWeight: 500,
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Bottom arrow */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileHover={{ opacity: 1, x: 0 }}
            style={{
              position: 'absolute',
              bottom: 20,
              right: 20,
              color: project.color,
            }}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </SectionReveal>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 5000,
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong"
        style={{
          borderRadius: 24,
          padding: 40,
          maxWidth: 600,
          width: '100%',
          maxHeight: '80vh',
          overflowY: 'auto',
          position: 'relative',
        }}
      >
        {/* Close */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'none',
            border: 'none',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            padding: 8,
          }}
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </motion.button>

        <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>{project.emoji}</div>
        <h2
          style={{
            fontSize: '1.8rem',
            fontWeight: 700,
            fontFamily: 'var(--font-heading)',
            marginBottom: 4,
          }}
        >
          {project.title}
        </h2>
        <p style={{ color: project.color, fontWeight: 500, marginBottom: 20 }}>
          {project.subtitle}
        </p>
        <p
          style={{
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            fontSize: '0.95rem',
            marginBottom: 28,
          }}
        >
          {project.description}
        </p>

        <h4
          style={{
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-text-secondary)',
            marginBottom: 12,
          }}
        >
          Key Features
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28 }}>
          {project.features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                color: 'var(--color-text)',
                fontSize: '0.9rem',
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: project.color,
                  flexShrink: 0,
                }}
              />
              {f}
            </motion.div>
          ))}
        </div>

        <h4
          style={{
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-text-secondary)',
            marginBottom: 12,
          }}
        >
          Tech Stack
        </h4>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                fontSize: '0.8rem',
                padding: '6px 16px',
                borderRadius: 20,
                background: `${project.color}15`,
                color: project.color,
                fontWeight: 500,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section">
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
          My Work
        </p>
        <h2 className="section-title gradient-text">Featured Projects</h2>
        <p className="section-subtitle" style={{ marginBottom: 60 }}>
          A selection of full-stack and frontend projects built with React.js, Python, Django, and Tailwind CSS.
        </p>
      </SectionReveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 24,
        }}
      >
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={setSelected}
            index={i}
          />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
