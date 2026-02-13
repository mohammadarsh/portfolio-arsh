import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import profileImg from '../assets/profile.jpg'
import Background2D from './Background2D'

const Hero = () => {
  return (
    <section className="hero">
      <Background2D />
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="role-chip">Data Engineer | ML Engineer</span>
          <h1>Data & ML Engineer focused on <span className="gradient-text">Reliable Data Systems</span></h1>
          <p className="subheadline">
            Mohammad Arsh — Data Engineer with experience in building real-time pipelines,
            machine learning models, and foundational quantitative engineering infrastructure.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" className="btn btn-secondary">
              Download Resume <Download size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-image-container"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="image-wrapper">
          <img src={profileImg} alt="Mohammad Arsh" className="profile-photo" />
          <div className="photo-glow"></div>
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          padding: 80px 40px;
          gap: 60px;
        }
        .scene-container {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
        }
        .hero-content {
          flex: 1.2;
          z-index: 2;
        }
        .hero-image-container {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2;
        }
        .image-wrapper {
          position: relative;
          width: 380px;
          height: 380px;
        }
        .profile-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px;
          border: 1px solid var(--border-color);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          z-index: 10;
          position: relative;
        }
        .photo-glow {
          position: absolute;
          top: -20px;
          right: -20px;
          bottom: -20px;
          left: -20px;
          background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
          filter: blur(40px);
          opacity: 0.15;
          z-index: 1;
          border-radius: 40px;
          animation: pulse-glow 4s infinite alternate;
        }
        @keyframes pulse-glow {
          from { opacity: 0.1; transform: scale(0.95); }
          to { opacity: 0.2; transform: scale(1.05); }
        }
        .role-chip {
          display: inline-block;
          padding: 6px 14px;
          background: rgba(88, 166, 255, 0.1);
          border: 1px solid rgba(88, 166, 255, 0.2);
          color: var(--accent-blue);
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 24px;
        }
        h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 1.1;
          margin-bottom: 24px;
        }
        .gradient-text {
          background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .subheadline {
          font-size: 1.2rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin-bottom: 40px;
        }
        .hero-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 28px;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-primary {
          background: var(--accent-blue);
          color: white;
        }
        .btn-primary:hover {
          background: #4a95e6;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(88, 166, 255, 0.2);
        }
        .btn-secondary {
          border: 1px solid var(--border-color);
          color: var(--text-primary);
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.05);
          transform: translateY(-3px);
        }
        @media (max-width: 1024px) {
          .hero {
            flex-direction: column-reverse;
            padding-top: 140px;
            text-align: center;
            justify-content: center;
          }
          .hero-content {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-cta { justify-content: center; }
          .image-wrapper { width: 280px; height: 280px; }
        }
      `}} />
    </section>
  )
}

export default Hero
