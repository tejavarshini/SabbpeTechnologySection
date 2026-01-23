"use client";

import { motion } from "framer-motion";
import styles from "./AICapabilities.module.css";

const capabilities = [
  {
    icon: "🛡️",
    title: "Payment Protection",
    description: "Stops fraud before it happens"
  },
  {
    icon: "📊",
    title: "Smart Spending Insights",
    description: "Understand your spending patterns"
  },
  {
    icon: "🎯",
    title: "Faster Payments",
    description: "Money reaches instantly via best route"
  },
  {
    icon: "💬",
    title: "24/7 Chat Support",
    description: "Get instant answers anytime"
  },
  {
    icon: "🔍",
    title: "Pattern Learning",
    description: "App learns and adapts to you"
  },
  {
    icon: "⚡",
    title: "Background Optimization",
    description: "Faster, smoother experience overall"
  }
];

export function AICapabilities() {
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
          <h2 className={styles.title}>What AI Does for You</h2>
          <p className={styles.subtitle}>
            Simple ways AI makes your payment experience better
          </p>
        </motion.div>

        <div className={styles.grid}>
          {capabilities.map((capability, index) => (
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
                {/* Icon gently scales on card hover - shows this feature is "activating" */}
                <motion.div 
                  className={styles.icon}
                  whileHover={{ 
                    scale: 1.2,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.4 }
                  }}
                >
                  {capability.icon}
                </motion.div>
              </div>
              
              {/* Title appears slightly after card - creates reading flow */}
              <motion.h3 
                className={styles.cardTitle}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.2 }}
              >
                {capability.title}
              </motion.h3>
              
              {/* Description fades in last - natural reading order */}
              <motion.p 
                className={styles.cardDescription}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.3 }}
              >
                {capability.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
