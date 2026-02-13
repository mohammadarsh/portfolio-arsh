import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="contact-box glass">
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-sub">
            Open to global opportunities and collaborations in Data Engineering,
            ML Systems, and Quantitative Engineering.
          </p>

          <div className="contact-links">
            <a href="mailto:arshworkspace11@gmail.com" className="contact-link">
              <Mail /> arshworkspace11@gmail.com
            </a>
            <a href="tel:+916376265043" className="contact-link">
              ☎️ +91 6376265043
            </a>
            <a href="https://www.linkedin.com/in/arsh2002/" className="contact-link" target="_blank" rel="noopener noreferrer">
              <Linkedin /> LinkedIn
            </a>
            <a href="https://github.com/mohammadarsh" className="contact-link" target="_blank" rel="noopener noreferrer">
              <Github /> GitHub
            </a>
          </div>
        </div>

        <footer className="footer">
          <p className="footer-line">Data Engineer | ML Engineer</p>
          <p className="footer-credit">© 2024 Mohammad Arsh. Built with React & Framer Motion.</p>
        </footer>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .contact {
          padding-top: 100px;
          text-align: center;
        }
        .contact-box {
          padding: 60px;
          border-radius: 24px;
          max-width: 800px;
          margin: 0 auto 80px;
        }
        .contact-sub {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
        }
        .contact-links {
          display: flex;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
        }
        .contact-link {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.1rem;
          color: var(--text-primary);
          padding: 12px 24px;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          transition: all 0.2s;
        }
        .contact-link:hover {
          border-color: var(--accent-blue);
          background: rgba(88, 166, 255, 0.1);
          transform: translateY(-3px);
        }
        .footer {
          border-top: 1px solid var(--border-color);
          padding-top: 40px;
          color: var(--text-secondary);
        }
        .footer-line {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 16px;
          font-style: italic;
        }
        .footer-credit {
          font-size: 0.85rem;
          opacity: 0.6;
        }
        @media (max-width: 600px) {
          .contact-box { padding: 40px 20px; }
          .contact-links { flex-direction: column; align-items: stretch; }
        }
      `}} />
    </section>
  )
}

export default Contact
