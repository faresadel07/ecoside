import { useCallback, useEffect, useState } from 'react';
import type { MenuItem } from '../data/menu';

export interface CartLine {
  key: string;
  item: MenuItem;
  variantLabel?: string;
  smoked?: boolean;
  unitPrice: number;
  qty: number;
}

const STORAGE_KEY = 'ecoside-cart-v1';

const lineKey = (item: MenuItem, variantLabel?: string, smoked?: boolean) =>
  `${item.id}::${variantLabel ?? ''}::${smoked ? 'sm' : 'nm'}`;

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as CartLine[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ignore quota errors
    }
  }, [lines]);

  const addItem = useCallback(
    (item: MenuItem, opts?: { variantLabel?: string; smoked?: boolean }) => {
      const variantLabel = opts?.variantLabel;
      const smoked = opts?.smoked ?? false;

      let unitPrice = item.price;
      if (variantLabel && item.variants) {
        const v = item.variants.find((x) => x.label === variantLabel);
        if (v) unitPrice = v.price;
      }
      if (smoked && item.priceSmoked != null) {
        unitPrice = item.priceSmoked;
      }

      const key = lineKey(item, variantLabel, smoked);

      setLines((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
        }
        return [...prev, { key, item, variantLabel, smoked, unitPrice, qty: 1 }];
      });
    },
    [],
  );

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const decreaseLine = useCallback((key: string) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const increaseLine = useCallback((key: string) => {
    setLines((prev) => prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const totalQty = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);

  return { lines, addItem, removeLine, decreaseLine, increaseLine, clear, totalQty, total };
}
