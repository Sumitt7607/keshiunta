import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "motion/react";
import { ShoppingBag, ArrowUpRight, Star, Leaf, Sparkles, Award, Menu, X } from "lucide-react";
import heroSerum from "@/assets/hero-serum.jpg";
import lipstick from "@/assets/product-lipstick.jpg";
import cream from "@/assets/product-cream.jpg";
import perfume from "@/assets/product-perfume.jpg";
import mascara from "@/assets/product-mascara.jpg";
import portrait from "@/assets/model-portrait.jpg";
import texture from "@/assets/texture-gold.jpg";
import { useCart, type Product } from "./cart";
import { Campaign, Ingredients, Insta, FAQ, Contact, WhatsAppFab } from "./extras";

const products: Product[] = [
  { id: "p1", name: "Aurum Serum", tagline: "Glow drops · 30ml", price: 128, image: heroSerum, shade: "Liquid Gold" },
  { id: "p2", name: "Velvet Lip", tagline: "Matte rouge", price: 42, image: lipstick, shade: "Rouge 01" },
  { id: "p3", name: "Soie Crème", tagline: "Day veil · 50ml", price: 96, image: cream, shade: "Silk" },
  { id: "p4", name: "Nuit Parfum", tagline: "Eau de parfum · 50ml", price: 184, image: perfume, shade: "Amber" },
  { id: "p5", name: "Plume Mascara", tagline: "Lash architect", price: 38, image: mascara, shade: "Noir" },
  { id: "p6", name: "Hydra Mist", tagline: "Dew tonic · 100ml", price: 54, image: cream, shade: "Rose" },
];

export function Landing() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Nav />
      <Hero />
      <Marquee />
      <Manifesto />
      <Collection />
      <Campaign />
      <Ingredients />
      <Ritual />
      <Testimonials />
      <Insta />
      <FAQ />
      <Contact />
      <Newsletter />
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function Nav() {
  const { setOpen, count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="fixed inset-x-0 top-0 z-30 mix-blend-difference"
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-6 py-5 text-cream md:px-12">
          {/* Left: desktop nav / mobile hamburger */}
          <div className="flex items-center">
            <nav className="hidden gap-8 text-[11px] uppercase tracking-[0.25em] md:flex">
              <a href="#shop" className="hover:text-gold">Shop</a>
              <a href="#ritual" className="hover:text-gold">Ritual</a>
              <a href="#story" className="hover:text-gold">Story</a>
            </nav>
            <button
              onClick={() => setMobileOpen(true)}
              className="flex items-center md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Center: logo */}
          <a href="#" className="text-center font-display text-lg tracking-[0.25em] md:text-2xl">
            KESHIUNTA
          </a>

          {/* Right: actions */}
          <div className="flex items-center justify-end gap-4 text-[11px] uppercase tracking-[0.25em] md:gap-6">
            <a href="#" className="hidden hover:text-gold md:block">Search</a>
            <a href="#" className="hidden hover:text-gold md:block">Account</a>
            <button onClick={() => setOpen(true)} className="flex items-center gap-1.5 hover:text-gold md:gap-2">
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span>({count})</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Slide-In Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-ink/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 240 }}
              className="fixed left-0 top-0 z-50 flex h-full w-72 flex-col bg-cream px-8 py-10 shadow-2xl"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="font-display text-xl tracking-[0.25em] text-ink">KESHIUNTA</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5 text-ink" />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                {[
                  { label: "Shop", href: "#shop" },
                  { label: "Ritual", href: "#ritual" },
                  { label: "Story", href: "#story" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Contact", href: "#contact" },
                ].map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-3xl font-light tracking-tight text-ink hover:text-gold transition-colors"
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Composed in Grasse, France
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink">
      <motion.img
        src={heroSerum}
        alt="Aurum Serum"
        style={{ scale, y }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <motion.div style={{ opacity }} className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-16 text-cream sm:px-8 md:px-12 md:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gold sm:mb-6 sm:text-[11px]"
        >
          New · Edition Aurum
        </motion.p>
        <h1 className="font-display text-[17vw] font-light leading-[0.85] tracking-tighter sm:text-[14vw] md:text-[9vw]">
          {"Luminous".split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.05, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {c}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block italic text-gold"
          >
            in gold.
          </motion.span>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-6 flex flex-col items-start gap-6 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-8"
        >
          <p className="max-w-sm text-sm text-cream/80 sm:max-w-md sm:text-base md:text-lg">
            A single drop of cold-pressed Mediterranean gold and 24 botanicals. Skin that catches every light in the room.
          </p>
          <a
            href="#shop"
            className="group flex shrink-0 items-center gap-3 border-b border-cream/40 pb-2 text-[10px] uppercase tracking-[0.3em] transition-colors hover:border-gold hover:text-gold sm:text-[11px]"
          >
            Discover the Edition
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-cream/60"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = ["Cruelty-Free", "Made in France", "Clean Formula", "Refillable", "Dermatologist Tested", "Botanical"];
  const row = [...items, ...items, ...items];
  return (
    <section className="overflow-hidden border-y border-ink/10 bg-cream py-5 md:py-8">
      <div className="flex whitespace-nowrap marquee">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-8 px-4 font-display text-2xl sm:gap-12 sm:px-6 md:text-5xl">
            <span className="italic">{t}</span>
            <span className="text-gold">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-cream py-20 md:py-48">
      <motion.img
        src={texture}
        style={{ y }}
        alt=""
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 object-cover opacity-40"
      />
      <div className="relative mx-auto grid max-w-[1600px] gap-8 px-5 sm:px-8 md:grid-cols-12 md:gap-16 md:px-12">
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">— Manifesto</p>
        </div>
        <div className="md:col-span-9">
          <p className="font-display text-2xl font-light leading-[1.1] tracking-tight sm:text-3xl md:text-6xl">
            <RevealText>
              We believe beauty is a slow ritual. A pause. A breath of jasmine, a glide of gold across the cheekbone. Every KESHIUNTA formula is composed like a perfume — by hand, in small batches, with reverence for the skin.
            </RevealText>
          </p>
        </div>
      </div>
    </section>
  );
}

function RevealText({ children }: { children: string }) {
  const words = children.split(" ");
  return (
    <span>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0.15 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: i * 0.025 }}
          className="inline-block"
        >
          {w}&nbsp;
        </motion.span>
      ))}
    </span>
  );
}

function Collection() {
  return (
    <section id="shop" className="bg-cream pb-20 md:pb-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        <div className="mb-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 md:mb-16 md:flex md:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">— Collection 01</p>
            <h2 className="mt-3 font-display text-4xl font-light tracking-tighter sm:text-5xl md:text-7xl">
              The <em className="text-gold">Edit</em>
            </h2>
          </div>
          <a href="#" className="shrink-0 text-[11px] uppercase tracking-[0.3em] hover:text-gold">View all →</a>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3 lg:gap-y-16">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add } = useCart();
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        {/* Desktop hover button */}
        <button
          onClick={() => add(product)}
          className="absolute inset-x-3 bottom-3 hidden translate-y-3 bg-ink/90 py-3 text-[10px] uppercase tracking-[0.3em] text-cream opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-gold hover:text-ink sm:block sm:inset-x-4 sm:bottom-4"
        >
          Add to Bag — ${product.price}
        </button>
        {/* Mobile tap button always visible */}
        <button
          onClick={() => add(product)}
          className="absolute inset-x-3 bottom-3 bg-ink/85 py-2.5 text-[9px] uppercase tracking-[0.2em] text-cream backdrop-blur sm:hidden"
        >
          Add — ${product.price}
        </button>
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2 sm:mt-5 sm:gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg sm:text-2xl">{product.name}</h3>
          <p className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground sm:mt-1 sm:text-xs">{product.tagline}</p>
        </div>
        <div className="shrink-0 font-display text-base sm:text-xl">${product.price}</div>
      </div>
    </motion.div>
  );
}

function Ritual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [-60, 60]), { damping: 30, stiffness: 100 });

  const steps = [
    { n: "01", icon: Leaf, t: "Cleanse", d: "Botanical milk dissolves the day." },
    { n: "02", icon: Sparkles, t: "Treat", d: "Aurum Serum — five drops, warmed in palms." },
    { n: "03", icon: Award, t: "Seal", d: "Soie Crème, pressed in upward strokes." },
  ];

  return (
    <section id="ritual" ref={ref} className="relative overflow-hidden bg-ink py-20 text-cream md:py-48 grain">
      <div className="relative mx-auto grid max-w-[1600px] gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-16 md:px-12">
        <motion.div style={{ y: y1 }} className="relative aspect-[4/3] overflow-hidden sm:aspect-[3/4]">
          <img src={portrait} alt="Model" loading="lazy" className="h-full w-full object-cover" />
        </motion.div>

        <motion.div style={{ y: y2 }} className="flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold">— The Ritual</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-[1] tracking-tighter sm:text-5xl md:mt-6 md:text-7xl">
            Three minutes.<br />
            <em className="text-gold">Infinite radiance.</em>
          </h2>
          <div className="mt-8 space-y-6 md:mt-12 md:space-y-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="grid grid-cols-[auto_auto_minmax(0,1fr)] items-start gap-4 border-t border-cream/15 pt-5 md:gap-6 md:pt-6"
              >
                <span className="font-display text-2xl text-gold md:text-3xl">{s.n}</span>
                <s.icon className="mt-1.5 h-4 w-4 text-gold md:h-5 md:w-5" />
                <div className="min-w-0">
                  <h3 className="font-display text-xl md:text-2xl">{s.t}</h3>
                  <p className="mt-1 text-sm text-cream/70">{s.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { q: "My skin has never looked so alive. Aurum is a love letter.", a: "Vogue France" },
    { q: "The closest thing to bottled candlelight.", a: "Harper's Bazaar" },
    { q: "A new house defining modern luxury beauty.", a: "Elle" },
  ];
  return (
    <section className="bg-blush/40 py-20 md:py-48">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        <p className="mb-10 text-[11px] uppercase tracking-[0.4em] text-muted-foreground md:mb-16">— Press</p>
        <div className="grid gap-8 sm:grid-cols-3 md:gap-12">
          {quotes.map((q, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="border-t border-ink/20 pt-6 md:pt-8"
            >
              <div className="mb-3 flex gap-1 text-gold md:mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-3 w-3 fill-current" />)}
              </div>
              <blockquote className="font-display text-xl font-light leading-snug tracking-tight sm:text-2xl md:text-3xl">
                "{q.q}"
              </blockquote>
              <figcaption className="mt-4 text-[11px] uppercase tracking-[0.3em] text-muted-foreground md:mt-6">
                — {q.a}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="bg-cream py-20 md:py-48">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-display text-4xl font-light tracking-tighter sm:text-5xl md:text-7xl">
          Join the <em className="text-gold">House</em>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm text-muted-foreground sm:text-base md:mt-6">
          First access to seasonal editions, private rituals, and a complimentary sample with your first order.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-8 flex max-w-md items-center border-b border-ink md:mt-12"
        >
          <input
            type="email"
            placeholder="Your email"
            className="flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
          />
          <button className="shrink-0 px-2 py-3 text-[11px] uppercase tracking-[0.3em] hover:text-gold">
            Subscribe →
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink py-14 text-cream md:py-16">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-12">
          <div className="sm:col-span-2">
            <p className="font-display text-2xl tracking-[0.2em] sm:text-3xl md:text-4xl">KESHIUNTA</p>
            <p className="mt-3 max-w-sm text-sm text-cream/60">
              Composed in Grasse. Crafted for the modern beauty ritual.
            </p>
          </div>
          {[
            { h: "Shop", l: ["Skin", "Lips", "Eyes", "Fragrance"] },
            { h: "House", l: ["Story", "Journal", "Stores", "Contact"] },
          ].map((c) => (
            <div key={c.h}>
              <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">{c.h}</p>
              <ul className="space-y-2 text-sm text-cream/70">
                {c.l.map((x) => <li key={x}><a href="#" className="hover:text-gold">{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/15 pt-6 text-[10px] uppercase tracking-[0.3em] text-cream/40 md:mt-16 md:flex-row md:gap-4 md:pt-8">
          <span>© 2026 KESHIUNTA Maison</span>
          <span>Composed with reverence.</span>
        </div>
      </div>
    </footer>
  );
}