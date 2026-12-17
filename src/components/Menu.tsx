import { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, MENU, type MenuCategory, type MenuItem } from '../data/menu';
import { MenuCard } from './MenuCard';

interface MenuProps {
  onAdd: (item: MenuItem, opts?: { variantLabel?: string; smoked?: boolean }) => void;
}

export const Menu = forwardRef<HTMLDivElement, MenuProps>(({ onAdd }, ref) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all');

  const visibleItems = activeCategory === 'all' ? MENU : MENU.filter((i) => i.category === activeCategory);

  return (
    <section ref={ref} className="relative py-20 px-4 bg-ecoside-dark">
      {/* bg accents */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-ecoside-orange/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-ecoside-red/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-ecoside-orange font-bold tracking-widest text-sm">OUR MENU</span>
          <h2 className="mt-2 text-5xl md:text-7xl font-black gradient-text">المنيو</h2>
          <p className="mt-3 text-white/60 max-w-xl mx-auto">اختر من أصنافنا المميزة ونحن نوصلها لك طازجة</p>
        </motion.div>

        {/* Category tabs */}
        <div className="sticky top-0 z-30 -mx-4 px-4 py-3 bg-ecoside-dark/80 backdrop-blur-xl mb-8 border-y border-white/5">
          <div className="flex gap-2 overflow-x-auto pb-1 scroll-smooth justify-start md:justify-center">
            <CategoryTab
              active={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              label="الكل"
              emoji="✨"
            />
            {CATEGORIES.map((c) => (
              <CategoryTab
                key={c.id}
                active={activeCategory === c.id}
                onClick={() => setActiveCategory(c.id)}
                label={c.name}
                emoji={c.emoji}
              />
            ))}
          </div>
        </div>

        {/* Items grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {visibleItems.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={onAdd} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
});

Menu.displayName = 'Menu';

function CategoryTab({
  active,
  onClick,
  label,
  emoji,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  emoji: string;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative px-5 py-2.5 rounded-full font-bold whitespace-nowrap transition flex items-center gap-2 ${
        active ? 'text-white' : 'text-white/60 hover:text-white'
      }`}
    >
      {active && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 bg-ecoside-gradient rounded-full shadow-lg shadow-ecoside-orange/30"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      <span className="relative z-10">{emoji}</span>
      <span className="relative z-10">{label}</span>
    </motion.button>
  );
}
