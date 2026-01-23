"use client";

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Shield, Zap, CreditCard, BarChart3 } from 'lucide-react';
import styles from './StackingCards.module.scss';

export interface CardData {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  color: string;
}

interface StackingCardsProps {
  items: CardData[];
}

const Card = ({ 
  item, 
  index, 
  activeLayer,
  total, 
  scrollProgress, 
  onSelect 
}: { 
  item: CardData; 
  index: number; 
  activeLayer: number | null;
  total: number;
  scrollProgress: any;
  onSelect: (e: React.MouseEvent) => void;
}) => {
  const step = 1 / total;
  const start = index * step;
  const end = start + step;
  
  const scrollScale = useTransform(
    scrollProgress,
    [start - 0.1, start, end, end + 0.1],
    [0.95, 1, 1, 0.95]
  );
  
  const isActive = activeLayer === index;
  
  return (
    <motion.div
      onClick={onSelect}
      layout
      className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
      style={{
        top: `calc(12vh + ${index * 50}px)`,
        height: '65vh',
        width: '100%',
        position: 'sticky',
        zIndex: isActive ? 1000 : index,
      }}
      animate={{
        scale: isActive ? 1.1 : 1,
        y: isActive ? -40 : 0,
        rotateX: isActive ? 0 : 2,
        z: isActive ? 200 : 0,
        filter: activeLayer !== null && !isActive ? "blur(15px) brightness(0.2) saturate(0)" : "none",
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 18,
        mass: 0.8
      }}
    >
      {/* Holographic Mesh Background */}
      <div className={styles.holographicMesh} />
      
      {/* Active Selection Glow */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.activeGlow}
          />
        )}
      </AnimatePresence>

      <div className={styles.layerBadge}>
        <motion.div layout className={styles.badge}>
          <span className={styles.badgeNumber}>
            {index + 1}
          </span>
          <span className={styles.badgeText}>Protocol Layer</span>
        </motion.div>
      </div>

      <div className={styles.imageWrapper}>
        <motion.img 
          src={item.image} 
          alt={item.title} 
          className={styles.image}
          animate={{ scale: isActive ? 1.15 : 1 }}
        />
        <div className={styles.imageOverlay} />
      </div>

      <div className={styles.content}>
        <motion.div layout className={styles.categoryWrapper}>
          <div className={styles.categoryLine} />
          <span className={styles.category}>{item.category}</span>
        </motion.div>
        
        <motion.h3 layout className={styles.title}>
          {item.title}
        </motion.h3>
        
        <motion.div layout className={styles.footer}>
          <p className={styles.description}>
            {item.description}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={styles.actionButton}
          >
            <div className={styles.actionButtonBg} />
            <ArrowRight className={styles.actionButtonIcon} />
          </motion.button>
        </motion.div>
      </div>

      {/* Futuristic Scanline Effect */}
      <div className={styles.scanline} />
    </motion.div>
  );
};

export function StackingCards({ items }: StackingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const scrollToSection = (index: number) => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const targetY = scrollTop + rect.top + (index * (container.offsetHeight / items.length));
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    setActiveLayer(index);
  };

  const icons = [CreditCard, Zap, Shield, BarChart3];

  return (
    <div 
      ref={containerRef} 
      className={styles.container}
      onClick={() => setActiveLayer(null)}
    >
      <div className={styles.navigation}>
        <div 
          className={styles.navWrapper}
          onClick={(e) => e.stopPropagation()}
        >
          {items.map((item, idx) => {
            const Icon = icons[idx] || Zap;
            return (
              <button
                key={`nav-${item.id}`}
                onClick={() => scrollToSection(idx)}
                className={`${styles.navButton} ${activeLayer === idx ? styles.navButtonActive : ''}`}
              >
                <Icon className={styles.navIcon} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.cardsWrapper}>
        <div className={styles.spacerTop} />
        {items.map((item, index) => (
          <Card 
            key={item.id} 
            item={item} 
            index={index} 
            activeLayer={activeLayer}
            total={items.length} 
            scrollProgress={scrollYProgress}
            onSelect={(e) => {
              e.stopPropagation();
              setActiveLayer(index === activeLayer ? null : index);
            }}
          />
        ))}
      </div>
    </div>
  );
}
