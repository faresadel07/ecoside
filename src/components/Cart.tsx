import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, Minus, Trash2, MessageCircle } from 'lucide-react';
import type { CartLine } from '../hooks/useCart';
import { RESTAURANT_INFO } from '../data/info';

interface CartProps {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  total: number;
  totalQty: number;
  onIncrease: (key: string) => void;
  onDecrease: (key: string) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

function buildWhatsAppUrl(lines: CartLine[], total: number) {
  const linesText = lines
    .map((l) => {
      const variantText = l.variantLabel ? ` (${l.variantLabel})` : '';
      const smokedText = l.smoked ? ' - مدخن' : '';
      return `• ${l.item.name}${variantText}${smokedText} × ${l.qty} = ${l.unitPrice * l.qty} ${RESTAURANT_INFO.currency}`;
    })
    .join('\n');

  const msg = [
    `🌯 طلب جديد من موقع ${RESTAURANT_INFO.name}`,
    '',
    linesText,
    '',
    `📋 المجموع: ${total} ${RESTAURANT_INFO.currency}`,
    '',
    'الاسم: ',
    'العنوان: ',
    'رقم الجوال: ',
  ].join('\n');

  return `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export function Cart({
  open,
  onClose,
  lines,
  total,
  totalQty,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}: CartProps) {
  const empty = lines.length === 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 md:right-auto md:left-0 bottom-0 w-full max-w-md bg-ecoside-dark-2 border-l border-ecoside-orange/20 z-50 flex flex-col shadow-2xl"
            dir="rtl"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-ecoside-orange/20 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ecoside-gradient flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white">سلة الطلب</h2>
                  <p className="text-xs text-white/60">{totalQty} صنف</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lines */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {empty && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center"
                >
                  <div className="text-8xl mb-4 opacity-30">🛒</div>
                  <p className="text-white/60 text-lg">السلة فارغة</p>
                  <p className="text-white/40 text-sm mt-2">اختر من المنيو لتبدأ طلبك</p>
                </motion.div>
              )}

              <AnimatePresence>
                {lines.map((line) => (
                  <motion.div
                    key={line.key}
                    layout
                    initial={{ opacity: 0, x: 30, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -30, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="glass rounded-2xl p-4 flex gap-3"
                  >
                    <div className="text-4xl">{line.item.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-bold truncate">{line.item.name}</h4>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {line.variantLabel && (
                          <span className="text-xs bg-ecoside-orange/20 text-ecoside-orange-light px-2 py-0.5 rounded-full">
                            {line.variantLabel}
                          </span>
                        )}
                        {line.smoked && (
                          <span className="text-xs bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full">
                            مدخن
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => onDecrease(line.key)}
                            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-bold text-white">{line.qty}</span>
                          <button
                            onClick={() => onIncrease(line.key)}
                            className="w-7 h-7 rounded-full bg-ecoside-orange hover:bg-ecoside-orange-dark flex items-center justify-center text-white transition"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-black text-ecoside-orange-light">
                          {line.unitPrice * line.qty} {RESTAURANT_INFO.currency}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemove(line.key)}
                      className="text-white/40 hover:text-red-400 transition self-start"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {!empty && (
              <div className="border-t border-white/10 p-5 bg-ecoside-dark-3/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">المجموع</span>
                  <motion.span
                    key={total}
                    initial={{ scale: 1.2, color: '#FB923C' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="text-3xl font-black"
                  >
                    {total} <span className="text-lg text-white/60">{RESTAURANT_INFO.currency}</span>
                  </motion.span>
                </div>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={buildWhatsAppUrl(lines, total)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold text-lg transition shadow-lg shadow-green-600/30"
                >
                  <MessageCircle className="w-6 h-6" />
                  اطلب عبر واتساب
                </motion.a>

                <button
                  onClick={onClear}
                  className="w-full text-center text-white/50 hover:text-red-400 text-sm py-2 transition"
                >
                  إفراغ السلة
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

interface FloatingCartButtonProps {
  totalQty: number;
  total: number;
  onClick: () => void;
}

export function FloatingCartButton({ totalQty, total, onClick }: FloatingCartButtonProps) {
  return (
    <AnimatePresence>
      {totalQty > 0 && (
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClick}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 bg-ecoside-gradient text-white px-6 py-4 rounded-full shadow-2xl shadow-ecoside-orange/40 flex items-center gap-4 font-bold"
        >
          <div className="relative">
            <ShoppingBag className="w-6 h-6" />
            <motion.span
              key={totalQty}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-white text-ecoside-orange text-xs font-black w-5 h-5 rounded-full flex items-center justify-center"
            >
              {totalQty}
            </motion.span>
          </div>
          <span>عرض السلة</span>
          <span className="bg-white/20 px-3 py-1 rounded-full">
            {total} {RESTAURANT_INFO.currency}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
