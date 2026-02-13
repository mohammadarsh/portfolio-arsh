import React from 'react'
import { motion } from 'framer-motion'
import { Cpu, Globe, Scale, TrendingUp } from 'lucide-react'

const futureGoals = [
    {
        title: "Quant Backtesting Engines",
        description: "High-performance systems to simulate complex trading strategies with minimal latency.",
        icon: <Cpu size={20} />
    },
    {
        title: "Financial Time-Series Pipelines",
        description: "Architecting real-time streaming data infrastructures for multi-asset market data.",
        icon: <Globe size={20} />
    },
    {
        title: "Risk Analytics Platforms",
        description: "Building dashboard systems to monitor portfolio risk and exposure in real-time.",
        icon: <Scale size={20} />
    },
    {
        title: "ML Forecasting Systems",
        description: "Applying advanced deep learning models to predict financial trends and anomalies.",
        icon: <TrendingUp size={20} />
    }
]

const FutureSystems = () => {
    return (
        <section className="future-systems">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="section-title">Systems I Aim to Build</h2>
                <div className="future-grid">
                    {futureGoals.map((goal, idx) => (
                        <motion.div
                            key={idx}
                            className="future-card glass"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <div className="future-icon">{goal.icon}</div>
                            <h3>{goal.title}</h3>
                            <p>{goal.description}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .future-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
        }
        .future-card {
          padding: 32px;
          border-radius: 16px;
          text-align: center;
          border: 1px dashed var(--border-color);
          background: transparent;
        }
        .future-icon {
          color: var(--accent-blue);
          margin-bottom: 20px;
          display: flex;
          justify-content: center;
        }
        .future-card h3 {
          font-size: 1.15rem;
          margin-bottom: 12px;
          color: var(--text-primary);
        }
        .future-card p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
      `}} />
        </section>
    )
}

export default FutureSystems
