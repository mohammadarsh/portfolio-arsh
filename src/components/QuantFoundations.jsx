import React from 'react'
import { motion } from 'framer-motion'
import { LineChart, Database, Activity, ShieldCheck } from 'lucide-react'

const QuantFoundations = () => {
  return (
    <section id="quant" className="quant-foundations">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Quantitative Interests & Foundations</h2>
        <p className="section-intro">
          I have a strong interest in the engineering side of quantitative finance. My focus is on
          understanding how data flows through financial systems and building tools to visualize that data.
        </p>

        <div className="quant-grid">
          <div className="quant-card glass">
            <LineChart className="card-icon" />
            <h3>Analytical Dashboards</h3>
            <p>Knowledge of building interactive dashboards to visualize financial metrics and market data trends.</p>
          </div>
          <div className="quant-card glass">
            <Database className="card-icon" />
            <h3>Data Fundamentals</h3>
            <p>Understanding of market data structures (OHLCV) and the basics of data cleaning for analysis.</p>
          </div>
          <div className="quant-card glass">
            <Activity className="card-icon" />
            <h3>Time-Series Basics</h3>
            <p>Foundational knowledge of processing time-series data to calculate basic metrics like returns and volatility.</p>
          </div>
          <div className="quant-card glass">
            <ShieldCheck className="card-icon" />
            <h3>System Reliability</h3>
            <p>Focus on data quality and ensuring the metrics displayed in dashboards are accurate and reliable.</p>
          </div>
        </div>

        <div className="disclaimer-box glass">
          <p>
            <strong>Note:</strong> My work in this area is focused on the engineering and analytical tools that support quantitative research, rather than active trading or strategy development.
          </p>
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .quant-foundations {
          background: radial-gradient(circle at 100% 0%, rgba(88, 166, 255, 0.05) 0%, transparent 50%);
        }
        .section-intro {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 800px;
          margin-bottom: 48px;
        }
        .quant-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-bottom: 48px;
        }
        .quant-card {
          padding: 32px;
          border-radius: 16px;
          border: 1px solid var(--border-color);
        }
        .card-icon {
          color: var(--accent-purple);
          margin-bottom: 20px;
          width: 32px;
          height: 32px;
        }
        .quant-card h3 {
          margin-bottom: 12px;
          font-size: 1.25rem;
        }
        .quant-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
        .disclaimer-box {
          padding: 24px;
          border-radius: 12px;
          border-left: 4px solid var(--accent-purple);
          background: rgba(188, 140, 255, 0.05);
        }
        .disclaimer-box p {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .disclaimer-box strong {
          color: var(--text-primary);
        }
      `}} />
    </section>
  )
}

export default QuantFoundations
