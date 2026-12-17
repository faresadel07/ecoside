import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Star } from 'lucide-react';

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
import { RESTAURANT_INFO } from '../data/info';

export function Location() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-ecoside-dark to-ecoside-dark-2">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-ecoside-orange font-bold tracking-widest text-sm">VISIT US</span>
          <h2 className="mt-2 text-5xl md:text-6xl font-black gradient-text">زورونا</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Map */}
          <motion.a
            href={RESTAURANT_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="block glass rounded-3xl overflow-hidden h-80 md:h-auto relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-ecoside-orange/30 to-ecoside-red/30 flex items-center justify-center">
              <div className="text-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block"
                >
                  <MapPin className="w-20 h-20 text-white mb-4 fill-ecoside-red" />
                </motion.div>
                <p className="text-white text-2xl font-bold mb-2">اضغط لعرض الموقع</p>
                <p className="text-white/80">على خرائط Google</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-noise opacity-10" />
          </motion.a>

          {/* Info */}
          <div className="space-y-4">
            <InfoCard icon={<MapPin className="w-6 h-6" />} title="العنوان" value={RESTAURANT_INFO.address} subtitle={RESTAURANT_INFO.addressEn} delay={0.1} />
            <InfoCard icon={<Clock className="w-6 h-6" />} title="ساعات الدوام" value={RESTAURANT_INFO.hours.display} delay={0.2} />
            <InfoCard
              icon={<Phone className="w-6 h-6" />}
              title="اتصل بنا"
              value={RESTAURANT_INFO.phone}
              link={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
              delay={0.3}
            />
            <InfoCard
              icon={<Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />}
              title="تقييم Google"
              value={`${RESTAURANT_INFO.rating} نجوم`}
              subtitle={`${RESTAURANT_INFO.reviews} تقييم`}
              delay={0.4}
            />
            <InfoCard
              icon={<InstagramIcon className="w-6 h-6" />}
              title="تابعنا"
              value="Instagram"
              link={RESTAURANT_INFO.social.instagram}
              delay={0.5}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  value,
  subtitle,
  link,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle?: string;
  link?: string;
  delay?: number;
}) {
  const inner = (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ x: -5 }}
      className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-ecoside-orange/50 transition"
    >
      <div className="w-14 h-14 rounded-2xl bg-ecoside-gradient flex items-center justify-center text-white shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <h4 className="text-white/60 text-sm">{title}</h4>
        <p className="text-white font-bold text-lg truncate">{value}</p>
        {subtitle && <p className="text-white/40 text-xs">{subtitle}</p>}
      </div>
    </motion.div>
  );

  if (link) {
    return (
      <a href={link} target="_blank" rel="noreferrer" className="block">
        {inner}
      </a>
    );
  }
  return inner;
}
