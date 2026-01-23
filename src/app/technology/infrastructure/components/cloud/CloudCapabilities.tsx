"use client";

import { motion } from "framer-motion";
import styles from "./CloudCapabilities.module.css";

const capabilities = [
  {
    icon: "🌍",
    title: "Global Reach",
    description: "Payments work instantly anywhere in the world"
  },
  {
    icon: "⚡",
    title: "Handles Peak Times",
    description: "System scales automatically during busy hours"
  },
  {
    icon: "🔄",
    title: "Automatic Backups",
    description: "Your data is always safely protected"
  },
  {
    icon: "🛡️",
    title: "Built-In Protection",
    description: "Multiple security layers keep data safe 24/7"
  },
  {
    icon: "📊",
    title: "Instant Updates",
    description: "Always get latest features and security patches"
  },
  {
    icon: "💪",
    title: "Never Goes Down",
    description: "System keeps running even if one server fails"
  }
];

export function CloudCapabilities() {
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
          <h2 className={styles.title}>What Cloud Computing Does for You</h2>
          <p className={styles.subtitle}>
            The invisible infrastructure keeping your payments fast and reliable
          </p>
        </motion.div>

        <div className={styles.grid}>
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className={styles.iconWrapper}>
                <div className={styles.icon}>{capability.icon}</div>
              </div>
              <h3 className={styles.cardTitle}>{capability.title}</h3>
              <p className={styles.cardDescription}>{capability.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
