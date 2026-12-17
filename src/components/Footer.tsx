import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { RESTAURANT_INFO } from '../data/info';

export function Footer() {
  return (
    <footer className="relative bg-ecoside-dark py-12 px-4 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-4">
        <Logo size={80} showText={false} animated={false} />
        <div>
          <h3 className="text-2xl font-display gradient-text">{RESTAURANT_INFO.name}</h3>
          <p className="text-white/40 text-sm">{RESTAURANT_INFO.tagline}</p>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white/30 text-xs mt-4"
        >
          © {new Date().getFullYear()} {RESTAURANT_INFO.name} - جميع الحقوق محفوظة
        </motion.p>
      </div>
    </footer>
  );
}
