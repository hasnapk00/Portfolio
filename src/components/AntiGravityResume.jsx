import { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { resumeData } from '../data/projects';
import SectionReveal from './SectionReveal';

function FloatingCard({ children, initialX, initialY, delay, color }) {
  const cardRef = useRef(null);
  const x = useMotionValue(initialX || 0);
  const y = useMotionValue(initialY || 0);
  const springX = useSpring(x, { damping: 30, stiffness: 50 });
  const springY = useSpring(y, { damping: 30, stiffness: 50 });
  const [driftAngle, setDriftAngle] = useState(Math.random() * Math.PI * 2);
  const driftSpeed = useRef(0.2 + Math.random() * 0.3);

  useEffect(() => {
    let animId;
    const drift = () => {
      setDriftAngle((prev) => prev + 0.003);
      x.set(initialX + Math.sin(driftAngle) * 15 * driftSpeed.current);
      y.set(initialY + Math.cos(driftAngle * 0.7) * 12 * driftSpeed.current);
      animId = requestAnimationFrame(drift);
    };
    drift();
    return () => cancelAnimationFrame(animId);
  }, [driftAngle, initialX, initialY, x, y]);

  return (
    <motion.div
      ref={cardRef}
      className="glass"
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        scale: 1.05,
        borderColor: color + '40',
        boxShadow: `0 15px 50px ${color}20`,
      }}
      style={{
        x: springX,
        y: springY,
        borderRadius: 20,
        padding: 28,
        willChange: 'transform',
      }}
      data-cursor-hover
    >
      {children}
    </motion.div>
  );
}

export default function AntiGravityResume() {
  return (
    <section id="resume" className="section" style={{ overflow: 'visible' }}>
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
          Anti-Gravity Zone
        </p>
        <h2 className="section-title gradient-text">Resume</h2>
        <p className="section-subtitle" style={{ marginBottom: 60 }}>
          Key highlights from my journey — floating in space.
        </p>
      </SectionReveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 30,
          position: 'relative',
        }}
      >
        {/* Education Card */}
        <FloatingCard initialX={0} initialY={0} delay={0.1} color="#6c63ff">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(108, 99, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}
            >
              🎓
            </div>
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
              }}
            >
              Education
            </h3>
          </div>
          <p style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
            {resumeData.education.degree}
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            {resumeData.education.university}
          </p>
          <span
            style={{
              display: 'inline-block',
              marginTop: 12,
              fontSize: '0.8rem',
              padding: '4px 12px',
              borderRadius: 20,
              background: 'rgba(108, 99, 255, 0.15)',
              color: '#6c63ff',
              fontWeight: 500,
            }}
          >
            {resumeData.education.status}
          </span>
        </FloatingCard>

        {/* Experience Card */}
        <FloatingCard initialX={0} initialY={0} delay={0.25} color="#00d4aa">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(0, 212, 170, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}
            >
              💼
            </div>
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
              }}
            >
              Experience
            </h3>
          </div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div>
                <p style={{ fontSize: '1.05rem', fontWeight: 700, color: '#00d4aa', marginBottom: 2 }}>
                  {exp.title}
                </p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text)' }}>
                  {exp.company}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                  {exp.location}
                </p>
                <span
                  style={{
                    display: 'inline-block',
                    marginTop: 6,
                    marginBottom: 12,
                    fontSize: '0.8rem',
                    padding: '4px 12px',
                    borderRadius: 20,
                    background: 'rgba(0, 212, 170, 0.15)',
                    color: '#00d4aa',
                    fontWeight: 500,
                  }}
                >
                  {exp.duration}
                </span>
              </div>
              <ul style={{ paddingLeft: 16, margin: 0, display: 'flex', flexDirection: 'column', gap: 6, listStyleType: 'disc' }}>
                {exp.points.map((pt, pi) => (
                  <li key={pi} style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </FloatingCard>

        {/* Highlights Card */}
        <FloatingCard initialX={0} initialY={0} delay={0.4} color="#e040fb">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(224, 64, 251, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}
            >
              ⚡
            </div>
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
              }}
            >
              Key Highlights
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {resumeData.highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.08 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: '0.88rem',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: '#e040fb',
                    flexShrink: 0,
                  }}
                />
                {h}
              </motion.div>
            ))}
          </div>
        </FloatingCard>

        {/* Full Stack Expertise Card */}
        <FloatingCard initialX={0} initialY={0} delay={0.55} color="#61dafb">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(97, 218, 251, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}
            >
              ⚛️
            </div>
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
              }}
            >
              Full Stack Expertise
            </h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              'React.js & Hooks',
              'Python & Django',
              'Django REST Framework',
              'PostgreSQL & MySQL',
              'Tailwind CSS',
              'Git & GitHub',
            ].map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.8rem',
                  padding: '6px 14px',
                  borderRadius: 20,
                  background: 'rgba(97, 218, 251, 0.1)',
                  color: '#61dafb',
                  fontWeight: 500,
                  border: '1px solid rgba(97, 218, 251, 0.15)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </FloatingCard>

        {/* Projects Count Card */}
        <FloatingCard initialX={0} initialY={0} delay={0.7} color="#ffd700">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(255, 215, 0, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}
            >
              🚀
            </div>
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
              }}
            >
              Projects Built
            </h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
            <span
              style={{
                fontSize: '3rem',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)',
                color: '#ffd700',
              }}
            >
              4
            </span>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Real-world projects
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
            From full-stack billing systems and weather dashboard APIs to food-ordering and school management apps.
          </p>
        </FloatingCard>
      </div>

      {/* Download CV button */}
      <SectionReveal delay={0.3}>
        <div style={{ textAlign: 'center', marginTop: 60 }}>
          <motion.a
            href="/Hasna_PK_Resume.pdf"
            download
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{ fontSize: '1rem', padding: '16px 40px' }}
            data-cursor-hover
          >
            <span style={{ position: 'relative', zIndex: 1 }}>Download Full Resume</span>
            <svg style={{ position: 'relative', zIndex: 1 }} width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.a>
        </div>
      </SectionReveal>
    </section>
  );
}
