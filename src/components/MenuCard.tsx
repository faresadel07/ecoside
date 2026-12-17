import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Flame, Check } from 'lucide-react';
import type { MenuItem } from '../data/menu';
import { RESTAURANT_INFO } from '../data/info';

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem, opts?: { variantLabel?: string; smoked?: boolean }) => void;
}

export function MenuCard({ item, onAdd }: MenuCardProps) {
  const [variantLabel, setVariantLabel] = useState(item.variants?.[0]?.label);
  const [smoked, setSmoked] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const hasSmoked = item.priceSmoked != null;
  const hasVariants = (item.variants?.length ?? 0) > 0;

  let displayPrice = item.price;
  if (hasVariants && variantLabel) {
    const v = item.variants!.find((x) => x.label === variantLabel);
    if (v) displayPrice = v.price;
  }
  if (smoked && hasSmoked) {
    displayPrice = item.priceSmoked!;
  }

  const handleAdd = () => {
    onAdd(item, { variantLabel, smoked });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`relative group glass rounded-3xl p-5 flex flex-col h-full overflow-hidden ${
        item.featured ? 'ring-2 ring-ecoside-orange/50' : ''
      }`}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-ecoside-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Featured badge */}
      {item.featured && (
        <div className="absolute top-3 left-3 z-10">
          <div className="bg-ecoside-gradient text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
            <Flame className="w-3 h-3" />
            الأكثر طلباً
          </div>
        </div>
      )}

      <div className="relative flex flex-col items-center text-center flex-grow">
        <motion.div
          whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
          className="text-6xl mb-3 mt-2"
        >
          {item.emoji}
        </motion.div>

        <h3 className="text-xl font-bold text-white">{item.name}</h3>
        {item.nameEn && <p className="text-xs text-white/40 mt-0.5">{item.nameEn}</p>}
        {item.description && (
          <p className="text-sm text-white/60 mt-2 leading-relaxed">{item.description}</p>
        )}

        {/* Variants */}
        {hasVariants && (
          <div className="flex flex-wrap gap-1.5 mt-3 justify-center">
            {item.variants!.map((v) => (
              <button
                key={v.label}
                onClick={() => setVariantLabel(v.label)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                  variantLabel === v.label
                    ? 'bg-ecoside-orange text-white shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        {/* Smoked toggle */}
        {hasSmoked && (
          <button
            onClick={() => setSmoked((s) => !s)}
            className={`mt-3 px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition ${
              smoked
                ? 'bg-orange-500/20 text-orange-300 ring-1 ring-orange-500/50'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            <Flame className="w-3 h-3" />
            {smoked ? 'مدخن ✓' : 'مدخن؟'}
          </button>
        )}
      </div>

      <div className="relative mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-baseline gap-1">
          <motion.span
            key={displayPrice}
            initial={{ scale: 1.3, color: '#FB923C' }}
            animate={{ scale: 1, color: '#ffffff' }}
            transition={{ duration: 0.3 }}
            className="text-3xl font-black"
          >
            {displayPrice}
          </motion.span>
          <span className="text-white/60 text-sm">{RESTAURANT_INFO.currency}</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleAdd}
          className={`relative w-12 h-12 rounded-full flex items-center justify-center font-bold text-white transition ${
            justAdded ? 'bg-green-500' : 'bg-ecoside-gradient hover:shadow-lg hover:shadow-ecoside-orange/50'
          }`}
        >
          <motion.div
            key={justAdded ? 'check' : 'plus'}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            {justAdded ? <Check className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
          </motion.div>
        </motion.button>
      </div>
    </motion.div>
  );
}
