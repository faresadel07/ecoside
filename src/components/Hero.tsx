import { motion } from 'framer-motion';
import { ChevronDown, Star, MapPin, Clock } from 'lucide-react';
import { Logo } from './Logo';
import { RESTAURANT_INFO } from '../data/info';

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-ecoside-dark">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-ecoside-orange/20 blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-ecoside-red/20 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-noise opacity-20" />
        {/* grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating shawarma emojis */}
      {['🌯', '🥙', '🍟', '🥤', '🍋', '🥭'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-5xl opacity-20 select-none pointer-events-none"
          style={{
            left: `${15 + ((i * 17) % 75)}%`,
            top: `${10 + ((i * 23) % 75)}%`,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-16">
        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-full px-4 py-2 mb-8 flex items-center gap-2"
        >
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-bold text-white">{RESTAURANT_INFO.rating}</span>
          <span className="text-white/60 text-sm">({RESTAURANT_INFO.reviews} تقييم على Google)</span>
        </motion.div>

        <Logo size={220} showText={false} />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 font-display text-7xl md:text-9xl gradient-text leading-none"
        >
          Ecoside
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-2 text-white/80 text-xl md:text-2xl font-bold tracking-widest"
        >
          SHAWARMA & MORE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-6 text-3xl md:text-5xl font-black text-white text-center"
        >
          أشهى <span className="gradient-text">شاورما</span> بالمدينة
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-4 text-white/70 text-lg md:text-xl text-center max-w-xl"
        >
          عربي، صاج، لبناني، عصائر طازجة وكوكتيلات مميزة. اطلب الآن وخلي طلبك يوصلك.
        </motion.p>

        {/* Info chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-8 flex flex-wrap gap-3 justify-center"
        >
          <div className="glass rounded-full px-4 py-2 flex items-center gap-2">
            <Clock className="w-4 h-4 text-ecoside-orange" />
            <span className="text-white/90 text-sm">{RESTAURANT_INFO.hours.display}</span>
          </div>
          <a
            href={RESTAURANT_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="glass rounded-full px-4 py-2 flex items-center gap-2 hover:bg-ecoside-orange/20 transition"
          >
            <MapPin className="w-4 h-4 text-ecoside-orange" />
            <span className="text-white/90 text-sm">{RESTAURANT_INFO.address}</span>
          </a>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, type: 'spring' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onExplore}
          className="mt-10 px-10 py-5 bg-ecoside-gradient text-white font-bold text-xl rounded-full glow-orange relative overflow-hidden group"
        >
          <span className="relative z-10 flex items-center gap-3">
            تصفح المنيو
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ChevronDown className="w-6 h-6" />
            </motion.span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" style={{ backgroundSize: '1000px 100%' }} />
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-white/40">
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
