import React from 'react'
import { motion } from 'framer-motion'

const experiences = [
  {
    role: "Junior Software Engineer",
    company: "FMI Technologies",
    period: "Present",
    highlights: [
      "Worked on quantitative analytical dashboards for financial data insights.",
      "Gained foundational knowledge in quantitative development and engineering.",
      "Improved system performance and data reliability for internal tools."
    ]
  },
  {
    role: "Software Developer Intern",
    company: "RADROCK",
    period: "Previous",
    highlights: [
      "Assisted in the development of data-driven systems and web applications.",
      "Implemented ML-driven features for automated content analysis.",
      "Collaborated on improving data collection and preprocessing scripts."
    ]
  }
]

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Work Experience</h2>
        <div className="timeline">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content glass">
                <div className="timeline-header">
                  <div>
                    <h3>{exp.role}</h3>
                    <span className="company">{exp.company}</span>
                  </div>
                  <span className="period">{exp.period}</span>
                </div>
                <ul className="highlights">
                  {exp.highlights.map((item, iIdx) => (
                    <li key={iIdx}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .timeline {
          padding-left: 20px;
          border-left: 1px solid var(--border-color);
          margin-top: 40px;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .timeline-item {
          position: relative;
        }
        .timeline-dot {
          position: absolute;
          left: -25px;
          top: 0;
          width: 9px;
          height: 9px;
          background: var(--accent-blue);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--accent-blue);
        }
        .timeline-content {
          padding: 32px;
          border-radius: 16px;
        }
        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        .timeline-header h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }
        .company {
          color: var(--accent-blue);
          font-weight: 500;
        }
        .period {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          background: rgba(48, 54, 61, 0.5);
          padding: 4px 10px;
          border-radius: 4px;
        }
        .highlights {
          list-style: none;
        }
        .highlights li {
          color: var(--text-secondary);
          margin-bottom: 12px;
          padding-left: 20px;
          position: relative;
        }
        .highlights li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--accent-purple);
        }
        @media (max-width: 600px) {
          .timeline-header { flex-direction: column; gap: 8px; }
        }
      `}} />
    </section>
  )
}

export default Experience
