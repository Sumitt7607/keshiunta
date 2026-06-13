import { createContext, useContext, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ShoppingBag, Minus, Plus } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  shade?: string;
};

type CartItem = Product & { qty: number };

type CartCtx = {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (id: string) => void;
  setQty: (id: string, q: number) => void;
  open: boolean;
  setOpen: (b: boolean) => void;
  total: number;
  count: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const add = (p: Product) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...p, qty: 1 }];
    });
    setOpen(true);
  };
  const remove = (id: string) => setItems((p) => p.filter((i) => i.id !== id));
  const setQty = (id: string, q: number) =>
    setItems((p) => p.map((i) => (i.id === id ? { ...i, qty: Math.max(1, q) } : i)));

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <Ctx.Provider value={{ items, add, remove, setQty, open, setOpen, total, count }}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside provider");
  return c;
};

function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total } = useCart();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div className="flex items-center gap-2 font-display text-xl">
                <ShoppingBag className="h-4 w-4" /> Your Ritual
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
                  <p className="font-display text-2xl text-foreground">Your bag awaits.</p>
                  <p className="mt-2 text-sm">Choose your first ritual.</p>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((i) => (
                    <motion.li
                      key={i.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex gap-4"
                    >
                      <img src={i.image} alt={i.name} className="h-24 w-20 rounded-sm object-cover" />
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between font-display text-lg">
                          <span>{i.name}</span>
                          <span>${(i.price * i.qty).toFixed(0)}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{i.tagline}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2 border border-border">
                            <button className="px-2 py-1" onClick={() => setQty(i.id, i.qty - 1)}>
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-sm">{i.qty}</span>
                            <button className="px-2 py-1" onClick={() => setQty(i.id, i.qty + 1)}>
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => remove(i.id)}
                            className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-border px-6 py-5">
              <div className="mb-4 flex justify-between font-display text-xl">
                <span>Subtotal</span>
                <span>${total.toFixed(0)}</span>
              </div>
              <button className="group relative w-full overflow-hidden bg-ink py-4 text-xs uppercase tracking-[0.3em] text-cream">
                <span className="relative z-10">Checkout</span>
                <span className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              </button>
              <p className="mt-3 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
                Complimentary shipping over $80
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}