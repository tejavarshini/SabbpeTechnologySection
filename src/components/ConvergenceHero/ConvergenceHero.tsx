"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import styles from "./ConvergenceHero.module.scss";

const paymentIssues = [
  { text: "Settlement issues", sub: "Delayed liquidity & float" },
  { text: "Integration bottlenecks", sub: "Months of dev effort" },
  { text: "Checkout friction", sub: "High abandonment rates" },
  { text: "Onboarding Latency", sub: "Manual KYC hurdles" },
  { text: "Reconciliation", sub: "Manual bookkeeping errors" },
  { text: "High Transaction Cost", sub: "Hidden fees & markup" }
];

const solutions = [
  { text: "Custom Checkout", detail: "Removes payment friction and increases LTV with personalized UI." },
  { text: "No Code Setup", detail: "Go live instantly without engineering overhead or technical debt." },
  { text: "99.9% Uptime", detail: "Enterprise-grade reliability ensuring zero missed transactions." },
  { text: "Voice Auth", detail: "Biometric security that feels seamless and future-proof." },
  { text: "Instant KYC", detail: "Onboard merchants in under 2 hours with automated compliance." },
  { text: "Smart Subscriptions", detail: "Automated recurring billing cycles for predictable revenue." },
  { text: "Zero Hidden Fees", detail: "Transparent flat rates that scale with your business volume." }
];

export function ConvergenceHero() {
  return (
    <section className={styles.hero}>
      {/* Background Effects */}
      <div className={styles.background}>
        <div className={styles.gridBackground} />
        
        {/* Floating Data Nodes */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.floatingNode}
            animate={{
              x: [Math.random() * 100 + '%', Math.random() * 100 + '%'],
              y: [Math.random() * 100 + '%', Math.random() * 100 + '%'],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
          />
        ))}
        
        <div className={styles.glow} />
      </div>

      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "circOut" }}
          className={styles.badge}
        >
          <span className={styles.badgePulse}>
            <span className={styles.badgePulseOuter}></span>
            <span className={styles.badgePulseInner}></span>
          </span>
          <span className={styles.badgeText}>Financial Intelligence v4.0</span>
        </motion.div>

        <div className={styles.visualContainer}>
          {/* Background Atmosphere */}
          <div className={styles.atmosphere} />

          {/* Systematic Processing Visual */}
          <div className={styles.processingContainer}>
            {/* Payment Issues (Stage 1: Converging) */}
            {paymentIssues.map((issue, i) => (
              <motion.div
                key={`issue-${i}`}
                className={styles.issueCard}
                initial={{ 
                  x: Math.cos(i * 60 * Math.PI / 180) * 1000,
                  y: Math.sin(i * 60 * Math.PI / 180) * 1000,
                  opacity: 0,
                  scale: 1.5
                }}
                animate={{ 
                  x: [null, 0], 
                  y: [null, 0], 
                  opacity: [0, 1, 1, 0],
                  scale: 1.5
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  delay: i * 2,
                  repeatDelay: 10,
                  ease: [0.4, 0, 1, 1]
                }}
              >
                <div className={styles.issueContent}>
                  <div className={styles.issueIndicator} />
                  <div className={styles.issueText}>
                    <span className={styles.issueTitle}>{issue.text}</span>
                    <span className={styles.issueSub}>{issue.sub}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Central Module: SabbPe */}
            <motion.div
              animate={{ 
                x: [0, -4, 4, -4, 4, 0],
                y: [0, 4, -4, 4, -4, 0],
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 100px rgba(37,99,235,0.4)",
                  "0 0 180px rgba(37,99,235,0.8)",
                  "0 0 100px rgba(37,99,235,0.4)"
                ]
              }}
              transition={{ 
                x: { duration: 0.1, repeat: 10, repeatDelay: 1 },
                y: { duration: 0.1, repeat: 10, repeatDelay: 1 },
                scale: { duration: 2, repeat: Infinity },
                boxShadow: { duration: 2, repeat: Infinity }
              }}
              className={styles.centralModule}
            >
              {/* Glitter Particles */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={`glitter-${i}`}
                  className={styles.glitter}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    x: [0, (Math.random() - 0.5) * 250],
                    y: [0, (Math.random() - 0.5) * 150]
                  }}
                  transition={{ 
                    duration: Math.random() * 1.5 + 0.5, 
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}

              <div className={styles.moduleGradient} />
              
              <div className={styles.moduleContent}>
                <div className={styles.logoWrapper}>
                  <motion.span className={styles.logoMain}>Sabb</motion.span>
                  <span className={styles.logoSub}>Pe</span>
                </div>
              </div>
              
              {/* Rectangular Orbital Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className={styles.orbitalRing}
              />
            </motion.div>

            {/* Solutions (Stage 2: Static Emerging) */}
            {solutions.map((solution, i) => (
              <motion.div
                key={`solution-${i}`}
                className={styles.solutionCard}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{ 
                  x: Math.cos((i * 51.4) * Math.PI / 180) * 450,
                  y: Math.sin((i * 51.4) * Math.PI / 180) * 450,
                  opacity: 1,
                  scale: 1
                }}
                transition={{ 
                  duration: 1.5, 
                  delay: i * 0.5 + 5,
                  ease: "circOut"
                }}
              >
                <div className={styles.solutionContent}>
                  <div className={styles.solutionHeader}>
                    <div className={styles.solutionIndicator} />
                    <span className={styles.solutionTitle}>{solution.text}</span>
                  </div>
                  <p className={styles.solutionDetail}>{solution.detail}</p>
                </div>
                
                {/* Connection Beam */}
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: 350 }}
                  transition={{ duration: 1, delay: i * 0.5 + 5 }}
                  className={styles.connectionBeam}
                  style={{ 
                    transform: `rotate(${(i * 51.4)}deg) translateX(-175px)` 
                  } as any}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className={styles.tagline}
        >
          Global payment rails for the hyper-connected economy. Zero-latency settlements. Quantum-grade security. The future of SaaS finance is liquid.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className={styles.cta}
        >
          <button className={styles.ctaPrimary}>
            Launch Protocol <ArrowUpRight className={styles.ctaIcon} />
          </button>
          <button className={styles.ctaSecondary}>
            Read Whitepaper
          </button>
        </motion.div>
      </div>
    </section>
  );
}
