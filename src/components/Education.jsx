import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, BookOpen } from 'lucide-react'

const educationData = [
    {
        degree: "Master of Computer Applications (MCA)",
        specialization: "Artificial Intelligence & Data Science",
        institution: "D Y Patil International University, Pune",
        period: "2023 – 2025",
        focus: "Strong grounding in AI, advanced machine learning, and data analytics."
    },
    {
        degree: "Bachelor of Computer Applications (BCA)",
        specialization: "Computer Science",
        institution: "Jai Narain Vyas University",
        period: "2020 – 2023",
        focus: "Focus on data structures, statistics, and software engineering fundamentals."
    }
]

const Education = () => {
    return (
        <section id="education" className="education">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="section-title">Education</h2>
                <div className="education-intro">
                    <p>My academic focus is aligned with solving real-world engineering problems through data-driven approaches.</p>
                </div>

                <div className="education-grid">
                    {educationData.map((edu, idx) => (
                        <motion.div
                            key={idx}
                            className="education-card glass"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <div className="edu-header">
                                <GraduationCap className="edu-icon" />
                                <div>
                                    <h3>{edu.degree}</h3>
                                    <span className="edu-spec">{edu.specialization}</span>
                                </div>
                            </div>
                            <div className="edu-body">
                                <p className="institution">{edu.institution}</p>
                                <div className="edu-meta">
                                    <span className="period">{edu.period}</span>
                                </div>
                                <div className="edu-focus">
                                    <BookOpen size={16} />
                                    <span>{edu.focus}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .education {
          padding-top: 40px;
        }
        .education-intro {
          margin-bottom: 40px;
          color: var(--text-secondary);
          font-size: 1.1rem;
          max-width: 800px;
        }
        .education-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
        }
        .education-card {
          padding: 32px;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .edu-header {
          display: flex;
          gap: 16px;
          align-items: center;
        }
        .edu-icon {
          color: var(--accent-blue);
          width: 32px;
          height: 32px;
        }
        .edu-header h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
          line-height: 1.2;
        }
        .edu-spec {
          color: var(--accent-purple);
          font-size: 0.9rem;
          font-weight: 500;
        }
        .institution {
          color: var(--text-primary);
          font-weight: 600;
          margin-bottom: 8px;
        }
        .edu-meta {
          margin-bottom: 16px;
        }
        .edu-meta .period {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          background: rgba(48, 54, 61, 0.5);
          padding: 4px 10px;
          border-radius: 4px;
        }
        .edu-focus {
          display: flex;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.4;
        }
        .edu-focus span {
          flex: 1;
        }
        @media (max-width: 480px) {
          .education-grid { grid-template-columns: 1fr; }
        }
      `}} />
        </section>
    )
}

export default Education
