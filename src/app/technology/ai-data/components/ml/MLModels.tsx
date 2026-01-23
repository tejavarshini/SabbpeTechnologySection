"use client";

import { motion } from "framer-motion";
import styles from "./MLModels.module.css";

const models = [
  {
    icon: "🛡️",
    title: "Learning Your Normal",
    description: "Spots unusual transactions instantly"
  },
  {
    icon: "📊",
    title: "Smarter Over Time",
    description: "Gets better with every transaction"
  },
  {
    icon: "🎯",
    title: "Personalized Insights",
    description: "Recommendations made just for you"
  },
  {
    icon: "⚡",
    title: "Better Payment Routes",
    description: "Finds fastest paths automatically"
  },
  {
    icon: "🔍",
    title: "Spotting the Unusual",
    description: "Catches suspicious activity instantly"
  },
  {
    icon: "💡",
    title: "Adapting to You",
    description: "Customizes your experience over time"
  }
];

export function MLModels() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>How Your App Gets Smarter</h2>
          <p className={styles.subtitle}>
            Simple ways Machine Learning improves with every transaction
          </p>
        </motion.div>

        <div className={styles.grid}>
          {models.map((model, index) => (
            <motion.div
              key={index}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
            >
              <div className={styles.iconWrapper}>
                {/* Icon gently scales on hover - shows this feature is "activating" */}
                <motion.div 
                  className={styles.icon}
                  whileHover={{ 
                    scale: 1.2,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.4 }
                  }}
                >
                  {model.icon}
                </motion.div>
              </div>

              {/* Title appears after card */}
              <motion.h3 
                className={styles.cardTitle}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.2 }}
              >
                {model.title}
              </motion.h3>
              
              {/* Description follows */}
              <motion.p 
                className={styles.cardDescription}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.3 }}
              >
                {model.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
