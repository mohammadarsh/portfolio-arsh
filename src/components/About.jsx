import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Background</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I am a <strong>Data Engineer</strong> with a strong foundation in <strong>AI & Data Science</strong> (MCA).
              My expertise lies in building robust, scalable systems that turn raw data into intelligent insights.
            </p>
            <p>
              Currently serving as a <strong>Junior Software Engineer</strong>, I've developed systems that support
              up to 1000+ users, focusing on data quality, performance optimization, and measurable impact.
            </p>
            <p>
              Beyond traditional data engineering, I have a deep analytical interest in <strong>Quantitative Trading Systems</strong>.
              I approach financial markets from an engineering perspective, focusing on the architecture of data pipelines
              and the reliability of backtesting frameworks.
            </p>
          </div>
          <div className="about-stats glass">
            <div className="stat-item">
              <span className="stat-value">1000+</span>
              <span className="stat-label">System Users</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">20%</span>
              <span className="stat-label">Accuracy Boost</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">95%</span>
              <span className="stat-label">Model Precision</span>
            </div>
          </div>
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .about {
          padding-bottom: 40px;
        }
        .section-title {
          font-size: 2.5rem;
          margin-bottom: 40px;
          position: relative;
          display: inline-block;
        }
        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 60px;
          height: 4px;
          background: var(--accent-blue);
          border-radius: 2px;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .about-text p {
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }
        .about-text strong {
          color: var(--text-primary);
          font-weight: 600;
        }
        .about-stats {
          padding: 40px;
          border-radius: 16px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        .stat-item {
          text-align: center;
        }
        .stat-value {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--accent-blue);
          font-family: var(--font-heading);
          line-height: 1.2;
        }
        .stat-label {
          font-size: 0.9rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        @media (max-width: 868px) {
          .about-grid { grid-template-columns: 1fr; gap: 40px; }
          .about-stats { grid-template-columns: repeat(3, 1fr); padding: 24px; }
        }
        @media (max-width: 480px) {
          .about-stats { grid-template-columns: 1fr; }
        }
      `}} />
    </section>
  )
}

export default About
