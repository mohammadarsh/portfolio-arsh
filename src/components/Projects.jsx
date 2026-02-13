import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: "Carbon Emission Prediction",
    problem: "Identifying key drivers of industrial carbon footprints to recommend mitigation strategies.",
    solution: "Developed a Random Forest regression model trained on global emission datasets with feature engineering for industry-specific metrics.",
    tech: ["Python", "Scikit-learn", "Random Forest", "Matplotlib"],
    impact: "Used by 1000+ users, achieved 20% data accuracy improvement over baseline models.",
    id: "carbon"
  },
  {
    title: "Spam Classifier Engine",
    problem: "High volume of irrelevant messages affecting communication efficiency in enterprise environments.",
    solution: "Built an NLP pipeline using TF-IDF vectorization and Naive Bayes architecture for high-speed classification.",
    tech: ["Python", "NLTK", "Streamlit", "Naive Bayes"],
    impact: "95% classification accuracy, deployed via Streamlit for real-time testing.",
    id: "spam"
  },
  {
    title: "Article AI Summarizer",
    problem: "Information overload from long-form content and news articles.",
    solution: "Created an automated URL-based summarization tool using NLP transformers for sentiment scoring and extraction.",
    tech: ["Python", "NLP", "Transformers", "Streamlit"],
    impact: "Reduced content consumption time by 70% with high-fidelity sentiment mapping.",
    id: "summarizer"
  }
]

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="project-card glass"
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{
                y: -10,
                rotateX: 5,
                rotateY: 5,
                transition: { duration: 0.2 }
              }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{ perspective: 1000 }}
            >
              <div className="project-header">
                <h3>{project.title}</h3>
                <div className="project-links">
                  <a href="https://github.com/mohammadarsh" target="_blank" rel="noopener noreferrer">
                    <Github size={20} className="icon-btn" />
                  </a>
                  <ExternalLink size={20} className="icon-btn" />
                </div>
              </div>

              <div className="project-content">
                <div className="project-info-item">
                  <span className="label">Problem</span>
                  <p>{project.problem}</p>
                </div>
                <div className="project-info-item">
                  <span className="label">Solution</span>
                  <p>{project.solution}</p>
                </div>
                <div className="project-impact glass">
                  <span className="impact-label">Impact Metric</span>
                  <p>{project.impact}</p>
                </div>
              </div>

              <div className="project-footer">
                <div className="project-tech">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }
        .project-card {
          padding: 40px;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .project-header h3 {
          font-size: 1.75rem;
          color: var(--accent-blue);
        }
        .project-links {
          display: flex;
          gap: 16px;
        }
        .icon-btn {
          cursor: pointer;
          color: var(--text-secondary);
        }
        .icon-btn:hover {
          color: var(--accent-blue);
        }
        .project-info-item .label {
          display: block;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-purple);
          margin-bottom: 8px;
          font-weight: 700;
        }
        .project-info-item p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }
        .project-info-item {
          margin-bottom: 24px;
        }
        .project-impact {
          background: rgba(188, 140, 255, 0.05);
          border: 1px solid rgba(188, 140, 255, 0.1);
          padding: 16px 24px;
          border-radius: 12px;
        }
        .impact-label {
          display: block;
          font-size: 0.7rem;
          text-transform: uppercase;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }
        .project-impact p {
          font-family: var(--font-mono);
          color: var(--text-primary);
          font-weight: 600;
        }
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .tech-tag {
          font-size: 0.8rem;
          color: var(--accent-blue);
          background: rgba(88, 166, 255, 0.1);
          padding: 4px 12px;
          border-radius: 4px;
        }
        @media (max-width: 768px) {
          .project-card { padding: 24px; }
          .project-header h3 { font-size: 1.4rem; }
        }
      `}} />
    </section>
  )
}

export default Projects
