"use client";

import { motion } from "framer-motion";
import styles from "./BlockchainFeatures.module.css";

const features = [
  {
    icon: "🔒",
    title: "Permanent Records",
    description: "Transactions can't be deleted or changed"
  },
  {
    icon: "👁️",
    title: "Complete Transparency",
    description: "See exactly how money moves at all times"
  },
  {
    icon: "⛓️",
    title: "Linked Protection",
    description: "Each transaction links to the previous one"
  },
  {
    icon: "✅",
    title: "Multiple Verifications",
    description: "Multiple sources verify each transaction"
  },
  {
    icon: "🚀",
    title: "Faster Settlements",
    description: "Money moves from days to minutes"
  },
  {
    icon: "🌐",
    title: "Cross-Border Simplicity",
    description: "International payments become simple"
  }
];

export function BlockchainFeatures() {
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
          <h2 className={styles.title}>Why Blockchain Matters</h2>
          <p className={styles.subtitle}>
            The features that make blockchain trustworthy for payments
          </p>
        </motion.div>

        <div className={styles.grid}>
          {features.map((feature, index) => (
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
                <div className={styles.icon}>{feature.icon}</div>
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
