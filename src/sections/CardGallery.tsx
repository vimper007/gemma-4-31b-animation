import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/Card';
import { CardModal } from '../components/CardModal';

const DATA = [
  { id: 1, title: 'Nebula', description: 'Deep space exploration through color.', color: '#A855F7' },
  { id: 2, title: 'Cyanide', description: 'High-contrast digital neon aesthetics.', color: '#06B6D4' },
  { id: 3, title: 'Magenta', description: 'Vibrant emotional frequency spikes.', color: '#EC4899' },
  { id: 4, title: 'Void', description: 'Exploring the silence of deep black.', color: '#1E293B' },
  { id: 5, title: 'Solar', description: 'Radiant energy and thermal gradients.', color: '#F59E0B' },
  { id: 6, title: 'Arctic', description: 'Cold, crisp, and crystalline structures.', color: '#BAE6FD' },
  { id: 7, title: 'Flora', description: 'Organic growth in a digital landscape.', color: '#10B981' },
  { id: 8, title: 'Pulse', description: 'The rhythm of a synthetic heart.', color: '#EF4444' },
];

export const CardGallery = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedCard = DATA.find(c => c.id === selectedId);

  return (
    <section id="section-1" className="min-h-screen w-full py-20 px-10 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl font-bold mb-4"
          >
            Interactive Gallery
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 font-mono uppercase tracking-widest"
          >
            Hover to tilt • Click to expand
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DATA.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card 
                {...item} 
                onSelect={(id) => setSelectedId(id)} 
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedCard && (
          <CardModal 
            {...selectedCard} 
            onClose={() => setSelectedId(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};
