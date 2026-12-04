import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';

export default function Contact() {

  const socials = [
    {
      name: 'Email',
      href: 'mailto:hasnaah.pk@gmail.com',
      icon: (
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'hasnaah.pk@gmail.com',
      color: '#6c63ff',
    },
    {
      name: 'Phone',
      href: 'tel:+917907673686',
      icon: (
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: '+91 7907673686',
      color: '#00d4aa',
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/hasna-pk-500367395',
      icon: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      label: 'hasna-pk-500367395',
      color: '#0077b5',
    },
    {
      name: 'GitHub',
      href: 'https://github.com/hasnapk00',
      icon: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.82 1.102.82 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
      label: 'github.com/hasnapk00',
      color: '#eaeaea',
    },
  ];

  return (
    <section id="contact" className="section">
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
          Get In Touch
        </p>
        <h2 className="section-title gradient-text">Let's Connect</h2>
        <p className="section-subtitle" style={{ marginBottom: 60 }}>
          Have a project in mind or just want to say hello? I'd love to hear from you.
        </p>
      </SectionReveal>

      <SectionReveal delay={0.1}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
          }}
        >
          {socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.href}
              target={social.name !== 'Email' && social.name !== 'Phone' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="glass"
              whileHover={{
                borderColor: social.color + '40',
                boxShadow: `0 8px 30px ${social.color}15`,
                y: -3,
              }}
              style={{
                borderRadius: 16,
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                textDecoration: 'none',
                color: 'var(--color-text)',
              }}
              data-cursor-hover
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: `${social.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: social.color,
                  flexShrink: 0,
                }}
              >
                {social.icon}
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{social.name}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  {social.label}
                </p>
              </div>
              <svg
                width="18"
                height="18"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                style={{ marginLeft: 'auto', color: 'var(--color-text-secondary)' }}
              >
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </motion.a>
          ))}
        </div>

        {/* Quick stats */}
        <div
          className="glass"
          style={{
            borderRadius: 16,
            padding: '24px 28px',
            marginTop: 24,
          }}
        >
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: 16 }}>
            Quick Facts
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
            {[
              { label: 'Experience', value: '1+ Yr' },
              { label: 'Projects', value: '4' },
              { label: 'Focus', value: 'Full Stack' },
              { label: 'Status', value: 'Available' },
            ].map((stat) => (
              <div key={stat.label}>
                <p style={{ fontSize: '1.4rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }} className="gradient-text">
                  {stat.value}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
