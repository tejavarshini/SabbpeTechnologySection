"use client";

import { motion } from "framer-motion";
import styles from "./IoTCapabilities.module.css";

const capabilities = [
  {
    icon: "⌚",
    title: "Wearable Payments",
    description: "Pay with a tap on your smartwatch"
  },
  {
    icon: "🚗",
    title: "Connected Vehicles",
    description: "Car pays for parking and fuel automatically"
  },
  {
    icon: "🏠",
    title: "Smart Home Integration",
    description: "Devices handle payments on their own"
  },
  {
    icon: "🏪",
    title: "Automated Retail",
    description: "Pick, walk out, pay automatically"
  },
  {
    icon: "📱",
    title: "Real-Time Notifications",
    description: "Instant payment alerts on all devices"
  },
  {
    icon: "🔐",
    title: "Secure Device Authentication",
    description: "Each device has unique security credentials"
  }
];

export function IoTCapabilities() {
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
          <h2 className={styles.title}>Connected Payment Experiences</h2>
          <p className={styles.subtitle}>
            How IoT makes payments more convenient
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
