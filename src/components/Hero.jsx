import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SectionReveal from './SectionReveal';

export default function Hero() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const nameLetters = 'Hasna PK'.split('');

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '0 24px',
        overflow: 'hidden',
      }}
    >
      {/* Decorative floating shapes */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '15%',
          right: '10%',
          width: 80,
          height: 80,
          borderRadius: 20,
          border: '1px solid rgba(108, 99, 255, 0.2)',
          background: 'rgba(108, 99, 255, 0.05)',
        }}
      />
      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, -8, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '8%',
          width: 60,
          height: 60,
          borderRadius: '50%',
          border: '1px solid rgba(0, 212, 170, 0.2)',
          background: 'rgba(0, 212, 170, 0.05)',
        }}
      />
      <motion.div
        animate={{
          y: [0, -12, 0],
          x: [0, 8, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          position: 'absolute',
          top: '40%',
          left: '15%',
          width: 40,
          height: 40,
          borderRadius: 10,
          border: '1px solid rgba(108, 99, 255, 0.15)',
          transform: 'rotate(45deg)',
        }}
      />

      <motion.div
        style={{
          textAlign: 'center',
          maxWidth: 800,
          perspective: 1000,
          rotateX,
          rotateY,
        }}
      >
        <SectionReveal>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.6 }}
            style={{
              fontSize: '1rem',
              color: 'var(--color-accent)',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: 20,
            }}
          >
            Welcome to my portfolio
          </motion.p>
        </SectionReveal>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.9, duration: 0.6 }}
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 24,
            letterSpacing: '-0.03em',
          }}
        >
          <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.5em', fontWeight: 400, display: 'block', marginBottom: 8 }}>
            Hi, I'm
          </span>
          {nameLetters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 3.0 + i * 0.06,
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{
                display: 'inline-block',
                whiteSpace: letter === ' ' ? 'pre' : 'normal',
              }}
              className="gradient-text"
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.6 }}
          style={{
            fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
            marginBottom: 24,
          }}
        >
          <span className="gradient-text" style={{ fontWeight: 600 }}>
            Junior Developer
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.7, duration: 0.6 }}
          style={{
            fontSize: '1.05rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            maxWidth: 640,
            margin: '0 auto 48px',
          }}
        >
          Junior Full Stack Developer with over a year of experience building web applications using
          Python, Django, Django REST Framework, React.js and Tailwind CSS. Strong team player with
          hands-on experience integrating React frontends with Django REST APIs. Seeking a Junior
          Developer role.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.9, duration: 0.6 }}
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover
          >
            <span style={{ position: 'relative', zIndex: 1 }}>View Projects</span>
            <svg style={{ position: 'relative', zIndex: 1 }} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </motion.a>
          <motion.a
            href="/Hasna_PK_Resume.pdf"
            download
            className="btn-secondary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover
          >
            Download CV
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', letterSpacing: '0.1em' }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            width: 20,
            height: 32,
            borderRadius: 10,
            border: '1.5px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: 6,
          }}
        >
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              width: 3,
              height: 8,
              borderRadius: 2,
              background: 'var(--color-accent)',
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
