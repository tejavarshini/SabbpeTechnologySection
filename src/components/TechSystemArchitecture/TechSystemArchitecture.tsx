'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ArchitectureFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string; // Tailwind color class like "from-orange-500 to-red-500"
}

export interface TechSystemArchitectureProps {
  corePlatformTitle: string;
  corePlatformDescription: string;
  coreIcon: React.ReactNode;
  features: ArchitectureFeature[];
}

// SVG Connector Line with animated dash
const ConnectorLine = ({
  fromX,
  fromY,
  toX,
  toY,
  delay,
}: {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  delay: number;
}) => {
  const distance = Math.sqrt(Math.pow(toX - fromX, 2) + Math.pow(toY - fromY, 2));

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <defs>
        <linearGradient id={`grad-${delay}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
          <stop offset="50%" stopColor="rgba(139, 92, 246, 0.6)" />
          <stop offset="100%" stopColor="rgba(236, 72, 153, 0.3)" />
        </linearGradient>
      </defs>
      <motion.line
        x1={fromX}
        y1={fromY}
        x2={toX}
        y2={toY}
        stroke={`url(#grad-${delay})`}
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{
          duration: 2,
          delay,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />
    </svg>
  );
};

// Feature Card Component
const FeatureCard = ({
  feature,
  index,
  total,
}: {
  feature: ArchitectureFeature;
  index: number;
  total: number;
}) => {
  const angle = (index / total) * Math.PI * 2;
  const radius = 200; // Distance from center

  const x = Math.cos(angle - Math.PI / 2) * radius;
  const y = Math.sin(angle - Math.PI / 2) * radius;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="absolute w-48"
      style={{
        left: `calc(50% + ${x}px - 96px)`,
        top: `calc(50% + ${y}px - 96px)`,
      }}
    >
      <motion.div
        whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 92, 246, 0.8)' }}
        className={cn(
          'relative p-4 rounded-xl border backdrop-blur-sm',
          'bg-gradient-to-br from-slate-900/60 to-black/60',
          'border-white/10 hover:border-purple-500/50',
          'transition-all duration-300',
          'shadow-lg hover:shadow-2xl'
        )}
      >
        {/* Accent glow background */}
        <div
          className={cn(
            'absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20',
            'blur-xl transition-opacity duration-300',
            `bg-gradient-to-br ${feature.accentColor}`
          )}
        />

        {/* Content */}
        <div className="relative z-10">
          <div className="text-3xl mb-2">{feature.icon}</div>
          <h3 className="text-sm font-bold text-white mb-2 line-clamp-2">
            {feature.title}
          </h3>
          <p className="text-xs text-gray-300 line-clamp-3">{feature.description}</p>

          {/* Accent underline */}
          <div
            className={cn(
              'h-1 w-6 rounded-full mt-3 bg-gradient-to-r',
              feature.accentColor
            )}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

// Core Platform Card
const CorePlatform = ({ title, description, icon }: Omit<TechSystemArchitectureProps, 'features'>) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 z-20"
    >
      <motion.div
        whileHover={{
          scale: 1.08,
          boxShadow: '0 0 60px rgba(139, 92, 246, 0.9)',
        }}
        className={cn(
          'relative p-6 rounded-2xl border-2',
          'bg-gradient-to-br from-purple-900/40 to-black/60',
          'border-purple-500/60 hover:border-purple-400',
          'backdrop-blur-md transition-all duration-300',
          'shadow-2xl hover:shadow-purple-500/50'
        )}
      >
        {/* Animated glow effect */}
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 blur-xl"
        />

        {/* Content */}
        <div className="relative z-10">
          <div className="text-5xl mb-4 text-center">{icon}</div>
          <h2 className="text-xl font-bold text-white text-center mb-2">{title}</h2>
          <p className="text-sm text-gray-200 text-center">{description}</p>

          {/* Center accent */}
          <div className="flex justify-center mt-4">
            <motion.div
              animate={{
                boxShadow: ['0 0 10px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.8)', '0 0 10px rgba(139, 92, 246, 0.5)'],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export function TechSystemArchitecture({
  corePlatformTitle,
  corePlatformDescription,
  coreIcon,
  features,
}: TechSystemArchitectureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Map scroll progress to opacity
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.5]);

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity }}
      className="relative w-full mx-auto bg-gradient-to-b from-slate-950 via-black to-slate-950 rounded-3xl overflow-hidden"
      style={{
        height: '700px',
      }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/30 via-transparent to-pink-950/20 pointer-events-none" />

      {/* SVG Connector Lines Container */}
      <div className="absolute inset-0 w-full h-full">
        {features.map((_, index) => {
          const angle = (index / features.length) * Math.PI * 2;
          const radius = 200;
          const toX = Math.cos(angle - Math.PI / 2) * radius + 350; // Assuming 700px width center
          const toY = Math.sin(angle - Math.PI / 2) * radius + 350; // Assuming 700px height center
          const fromX = 350;
          const fromY = 350;

          return (
            <svg
              key={`connector-${index}`}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              <defs>
                <linearGradient
                  id={`connector-grad-${index}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(59, 130, 246, 0.4)" />
                  <stop offset="50%" stopColor="rgba(139, 92, 246, 0.7)" />
                  <stop offset="100%" stopColor="rgba(236, 72, 153, 0.4)" />
                </linearGradient>
              </defs>
              <motion.line
                x1={fromX}
                y1={fromY}
                x2={toX}
                y2={toY}
                stroke={`url(#connector-grad-${index})`}
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.5 }}
                transition={{
                  duration: 2.5,
                  delay: index * 0.15,
                }}
              />
            </svg>
          );
        })}
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full">
        {/* Core Platform */}
        <CorePlatform
          corePlatformTitle={corePlatformTitle}
          corePlatformDescription={corePlatformDescription}
          coreIcon={coreIcon}
          features={features}
        />

        {/* Feature Cards in Circle */}
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            index={index}
            total={features.length}
          />
        ))}
      </div>

      {/* Bottom fade gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </motion.div>
  );
}
