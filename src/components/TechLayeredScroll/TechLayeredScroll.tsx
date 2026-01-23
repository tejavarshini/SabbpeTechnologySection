'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TechLayerItem {
  id: string;
  title: string;
  category: string;
  description: string;
  accentColor?: string; // e.g., "from-blue-500 to-cyan-500"
}

interface TechLayeredScrollProps {
  items: TechLayerItem[];
  onLayerClick?: (index: number) => void;
}

const TechLayer = ({
  item,
  index,
  activeLayer,
  total,
  onSelect,
}: {
  item: TechLayerItem;
  index: number;
  activeLayer: number | null;
  total: number;
  onSelect: (e: React.MouseEvent) => void;
}) => {
  const isActive = activeLayer === index;

  return (
    <motion.div
      onClick={onSelect}
      layout
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-700 bg-gradient-to-br from-slate-900 to-black cursor-pointer shadow-2xl',
        isActive
          ? 'border-blue-500 shadow-[0_0_80px_-12px_rgba(59,130,246,0.6)]'
          : 'border-white/10 hover:border-blue-400/50'
      )}
      style={{
        top: `calc(8vh + ${index * 40}px)`,
        height: '55vh',
        width: '100%',
        position: 'sticky',
        zIndex: isActive ? 1000 : index,
      }}
      animate={{
        scale: isActive ? 1.08 : 1,
        y: isActive ? -30 : 0,
        rotateX: isActive ? 0 : 2,
        filter: activeLayer !== null && !isActive ? 'blur(12px) brightness(0.3) saturate(0)' : 'none',
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 18,
        mass: 0.8,
      }}
    >
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-10 bg-grid-white pointer-events-none" />

      {/* Active Layer Glow */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              'absolute inset-0 bg-gradient-to-tr z-0',
              item.accentColor || 'from-blue-500/30 via-blue-400/10 to-cyan-400/20'
            )}
          />
        )}
      </AnimatePresence>

      {/* Layer Badge */}
      <div className="absolute left-8 top-8 z-20">
        <motion.div
          layout
          className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-4 py-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-[11px] font-bold text-white shadow-lg">
            {index + 1}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-widest text-white/70">
            {item.category}
          </span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-8 md:p-12">
        <motion.h3 layout className="mb-4 text-4xl md:text-6xl font-black text-white leading-tight">
          {item.title}
        </motion.h3>

        <motion.p layout className="mb-8 max-w-2xl text-base md:text-lg text-gray-300 font-light leading-relaxed">
          {item.description}
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group/btn self-start relative h-12 w-12 md:h-14 md:w-14 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-blue-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
          <ArrowRight className="relative z-10 h-5 w-5 md:h-6 md:w-6 text-black group-hover/btn:text-white transition-colors" />
        </motion.button>
      </div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-1/2 w-full" />
      </div>
    </motion.div>
  );
};

export function TechLayeredScroll({ items, onLayerClick }: TechLayeredScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const handleLayerSelect = (index: number) => {
    setActiveLayer(index === activeLayer ? null : index);
    onLayerClick?.(index);
  };

  const scrollToLayer = (index: number) => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const targetY = scrollTop + rect.top + (index * (container.offsetHeight / items.length));
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    setActiveLayer(index);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full px-4 pb-40 md:px-10 lg:px-20 pt-16"
      onClick={() => setActiveLayer(null)}
    >
      {/* Navigation Pills */}
      {items.length > 1 && (
        <div className="sticky top-24 z-[1100] mb-24 flex justify-center">
          <div
            className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/5 bg-black/60 p-2 backdrop-blur-3xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            {items.map((item, idx) => (
              <button
                key={`nav-${item.id}`}
                onClick={() => scrollToLayer(idx)}
                className={cn(
                  'group relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide transition-all duration-500',
                  activeLayer === idx
                    ? 'bg-blue-500 text-white shadow-[0_0_30px_rgba(59,130,246,0.5)] scale-105'
                    : 'hover:bg-white/10 text-gray-500 hover:text-white'
                )}
              >
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Layers Container */}
      <div className="mx-auto max-w-6xl space-y-[55vh] relative">
        <div className="h-16" />
        {items.map((item, index) => (
          <TechLayer
            key={item.id}
            item={item}
            index={index}
            activeLayer={activeLayer}
            total={items.length}
            onSelect={(e) => {
              e.stopPropagation();
              handleLayerSelect(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}
