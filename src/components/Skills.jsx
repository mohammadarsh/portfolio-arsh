import React from 'react'
import { motion } from 'framer-motion'
import { Database, Brain, BarChart3, LineChart } from 'lucide-react'

const skillCategories = [
  {
    title: "Data Engineering",
    icon: <Database size={24} />,
    skills: ["Python", "PySpark", "SQL", "Azure", "Firebase", "MongoDB", "Data Pipelines"]
  },
  {
    title: "Machine Learning",
    icon: <Brain size={24} />,
    skills: ["Scikit-learn", "NLP", "Random Forest", "TF-IDF", "Naive Bayes"]
  },
  {
    title: "Quantitative Foundations",
    icon: <LineChart size={24} />,
    skills: ["Market Data (OHLCV)", "Time-Series Basics", "Feature Engineering", "Returns & Volatility", "Sharpe Ratio (conceptual)"]
  },
  {
    title: "Analytics & Viz",
    icon: <BarChart3 size={24} />,
    skills: ["Power BI", "Excel", "Streamlit", "Matplotlib"]
  }
]

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              className="skill-card glass"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                rotateX: 2,
                rotateY: 2,
                transition: { duration: 0.2 }
              }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{ perspective: 1000 }}
            >
              <div className="skill-cat-header">
                <span className="skill-icon">{cat.icon}</span>
                <h3>{cat.title}</h3>
              </div>
              <div className="skill-tags">
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        .skill-card {
          padding: 32px;
          border-radius: 16px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .skill-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent-blue);
        }
        .skill-cat-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }
        .skill-icon {
          color: var(--accent-blue);
        }
        .skill-card h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }
        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .skill-tag {
          padding: 6px 12px;
          background: rgba(48, 54, 61, 0.5);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-family: var(--font-mono);
        }
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr; }
        }
      `}} />
    </section>
  )
}

export default Skills
