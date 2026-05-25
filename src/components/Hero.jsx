import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import useAppStore from '../store/useAppStore';
import { translations } from '../translations';

export default function Hero() {
  const { language } = useAppStore();
  const t = translations[language].hero;

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Video background */}
      <video
        autoPlay muted loop playsInline
        preload="none"
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', zIndex: 0,
        }}
      >
        <source src="/videos/13139071_3372_1440_30fps.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(10,10,10,0.65) 0%, rgba(10,10,10,0.85) 100%)',
        zIndex: 1,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center', padding: '2rem',
        width: '100%', maxWidth: '800px', margin: '0 auto',
      }}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontSize: 'clamp(2.4rem, 7vw, 5rem)',
            fontWeight: 900, letterSpacing: '-0.04em',
            color: '#fff', lineHeight: 1.05,
            marginBottom: '1.5rem',
          }}
        >
          Design That Moves Business
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            color: 'rgba(255,255,255,0.82)',
            lineHeight: 1.65, maxWidth: '560px',
            margin: '0 auto 2.5rem',
          }}
        >
          Brand identity, digital marketing, and web solutions for ambitious African businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <Link to="/portfolio" style={{
            padding: 'clamp(0.7rem, 2vw, 0.9rem) clamp(1.6rem, 4vw, 2.2rem)',
            borderRadius: '40px', background: '#fff', color: '#000',
            fontWeight: 700, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
            textDecoration: 'none', boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
            transition: 'opacity 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            See Our Work
          </Link>
          <Link to="/contact" style={{
            padding: 'clamp(0.7rem, 2vw, 0.9rem) clamp(1.6rem, 4vw, 2.2rem)',
            borderRadius: '40px', border: '1px solid rgba(255,255,255,0.7)',
            color: '#fff', background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            fontWeight: 600, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
            textDecoration: 'none', transition: 'opacity 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Start a Project
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          position: 'absolute', bottom: '2rem',
          left: '50%', transform: 'translateX(-50%)',
          zIndex: 2, display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '0.4rem',
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          style={{
            width: '1px', height: '40px',
            background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.6))',
          }}
        />
      </motion.div>
    </section>
  );
}
