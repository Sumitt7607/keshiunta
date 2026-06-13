import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast, Toaster } from "sonner";
import { Plus, Minus, MessageCircle, Instagram } from "lucide-react";
import campaign from "@/assets/campaign-hands.jpg";
import ingredients from "@/assets/ingredients.jpg";
import portrait from "@/assets/model-portrait.jpg";
import cream from "@/assets/product-cream.jpg";
import lipstick from "@/assets/product-lipstick.jpg";
import perfume from "@/assets/product-perfume.jpg";
import mascara from "@/assets/product-mascara.jpg";
import hero from "@/assets/hero-serum.jpg";

/* ---------------- Campaign Parallax ---------------- */
export function Campaign() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-20 md:px-12 md:py-48">
        <div className="relative aspect-[4/5] overflow-hidden">
          <motion.img style={{ scale }} src={campaign} alt="Campaign" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <motion.div style={{ y }} className="flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">— Campaign SS26</p>
          <h2 className="mt-5 font-display text-4xl font-light leading-[0.95] tracking-tighter sm:text-5xl md:mt-6 md:text-7xl">
            One drop.<br />
            <em className="text-gold">A thousand mornings.</em>
          </h2>
          <p className="mt-6 max-w-md text-sm text-muted-foreground sm:text-base md:mt-8 md:text-lg">
            Aurum is bottled time — twelve months of Provence sun pressed into a single elixir. Apply at dawn. Let your skin remember.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 md:mt-10 md:gap-4">
            <a href="#shop" className="group relative overflow-hidden border border-ink px-6 py-3 text-[11px] uppercase tracking-[0.3em] sm:px-8 sm:py-4">
              <span className="relative z-10 transition-colors group-hover:text-cream">Shop Aurum</span>
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 group-hover:scale-y-100" />
            </a>
            <a href="#contact" className="px-6 py-3 text-[11px] uppercase tracking-[0.3em] hover:text-gold sm:px-8 sm:py-4">Book a consultation →</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Ingredients ---------------- */
const stats = [
  { n: "98%", l: "Naturally derived" },
  { n: "24", l: "Botanicals per drop" },
  { n: "12mo", l: "Provence harvest" },
  { n: "0", l: "Animal testing" },
];
export function Ingredients() {
  return (
    <section className="bg-blush/30 py-20 md:py-48">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">— The Science</p>
            <h2 className="mt-5 font-display text-4xl font-light tracking-tighter sm:text-5xl md:mt-6 md:text-7xl">
              Botanical, <em className="text-gold">backed by chemistry.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm text-muted-foreground md:mt-8 md:text-base">
              We pair traditional Grasse perfumery with pharmaceutical-grade actives. Each batch is cold-pressed within 48 hours of harvest and tested in our Lyon laboratory.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 md:mt-12 md:gap-8">
              {stats.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="border-t border-ink/20 pt-4"
                >
                  <div className="font-display text-4xl font-light text-gold md:text-5xl">{s.n}</div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-[11px]">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden">
            <motion.img
              initial={{ scale: 1.2 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              src={ingredients}
              alt="Ingredients"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Instagram grid ---------------- */
const gram = [hero, lipstick, portrait, cream, perfume, campaign, mascara, ingredients];
export function Insta() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        <div className="mb-8 flex items-end justify-between md:mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">— On the Feed</p>
            <h2 className="mt-3 font-display text-3xl font-light tracking-tighter sm:text-4xl md:mt-4 md:text-5xl">@keshiunta.com</h2>
          </div>
          <a href="#" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] hover:text-gold">
            <Instagram className="h-4 w-4" /> <span className="hidden sm:inline">Follow</span>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 md:grid-cols-4">
          {gram.map((src, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="group relative aspect-square overflow-hidden bg-muted"
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-500 group-hover:bg-ink/40 group-hover:opacity-100">
                <Instagram className="h-5 w-5 text-cream sm:h-6 sm:w-6" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const faqs = [
  { q: "Are your formulas safe for sensitive skin?", a: "Every KESHIUNTA formula is dermatologist-tested and free from parabens, sulfates, and synthetic fragrance. Our Aurum line is suitable for reactive skin types." },
  { q: "Where do you ship?", a: "We ship worldwide from our atelier in Grasse, France. Complimentary express shipping on orders over $80, with 2–5 day delivery to most destinations." },
  { q: "What is your return policy?", a: "We offer a 30-day satisfaction guarantee. Opened products can be returned with a complimentary prepaid label." },
  { q: "Are KESHIUNTA products refillable?", a: "Yes. Our Soie Crème and Hydra Mist offer porcelain refill pods, reducing packaging by 78%." },
  { q: "How can I book a private consultation?", a: "Reach our concierge through the contact form below, or message us on WhatsApp for instant assistance." },
];
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream py-20 md:py-48">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-16 md:px-12">
        <div className="md:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">— Questions</p>
          <h2 className="mt-5 font-display text-4xl font-light leading-[1] tracking-tighter sm:text-5xl md:mt-6 md:text-6xl">
            Beautifully <em className="text-gold">answered.</em>
          </h2>
        </div>
        <div className="md:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-t border-ink/20 last:border-b">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left md:gap-6 md:py-6"
                >
                  <span className="font-display text-lg md:text-2xl">{f.q}</span>
                  <span className="shrink-0 text-gold">
                    {isOpen ? <Minus className="h-4 w-4 md:h-5 md:w-5" /> : <Plus className="h-4 w-4 md:h-5 md:w-5" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-6 text-sm text-muted-foreground md:pb-6 md:pr-12">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact form ---------------- */
const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100, "Too long"),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Subject required").max(150),
  message: z.string().trim().min(10, "Tell us a little more").max(1000, "Max 1000 characters"),
});
type FormVals = z.infer<typeof schema>;

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormVals>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormVals) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Message received", { description: `Merci, ${data.name}. Our concierge replies within 24h.` });
    reset();
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-20 text-cream md:py-48 grain">
      <Toaster position="top-center" richColors />
      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 md:grid-cols-12 md:gap-16 md:px-12">
        <div className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold">— Concierge</p>
          <h2 className="mt-5 font-display text-4xl font-light leading-[1] tracking-tighter sm:text-5xl md:mt-6 md:text-7xl">
            Write to <em className="text-gold">the house.</em>
          </h2>
          <p className="mt-6 max-w-sm text-sm text-cream/70 md:mt-8">
            Private consultations, press, and bespoke gifting. Our concierge replies within 24 hours, in confidence.
          </p>
          <dl className="mt-8 space-y-5 text-sm md:mt-12 md:space-y-6">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.3em] text-gold">Atelier</dt>
              <dd className="mt-1 text-cream/80">12 Rue des Roses, 06130 Grasse, France</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.3em] text-gold">Email</dt>
              <dd className="mt-1 text-cream/80">concierge@keshiunta.com</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.3em] text-gold">WhatsApp</dt>
              <dd className="mt-1 text-cream/80">+33 4 93 00 00 00</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="md:col-span-7 md:pl-12">
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
            <Field label="Name" error={errors.name?.message}>
              <input maxLength={100} {...register("name")} className="field" placeholder="Your name" />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input maxLength={255} type="email" {...register("email")} className="field" placeholder="you@domain.com" />
            </Field>
          </div>
          <div className="mt-6 md:mt-8">
            <Field label="Subject" error={errors.subject?.message}>
              <input maxLength={150} {...register("subject")} className="field" placeholder="Private consultation" />
            </Field>
          </div>
          <div className="mt-6 md:mt-8">
            <Field label="Message" error={errors.message?.message}>
              <textarea maxLength={1000} rows={5} {...register("message")} className="field resize-none" placeholder="Tell us about your ritual…" />
            </Field>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative mt-8 overflow-hidden border border-cream px-10 py-4 text-[11px] uppercase tracking-[0.3em] disabled:opacity-50 md:mt-10 md:px-12 md:py-5"
          >
            <span className="relative z-10 transition-colors group-hover:text-ink">
              {isSubmitting ? "Sending…" : "Send to Concierge"}
            </span>
            <span className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
          </button>
        </form>
      </div>

      <style>{`
        .field {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(252,251,248,0.25);
          padding: 12px 0;
          color: var(--cream);
          outline: none;
          font-family: var(--font-sans);
          font-size: 15px;
          transition: border-color 0.3s;
        }
        .field:focus { border-color: var(--gold); }
        .field::placeholder { color: rgba(252,251,248,0.35); }
      `}</style>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-gold">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

/* ---------------- Floating WhatsApp ---------------- */
export function WhatsAppFab() {
  const phone = "33493000000";
  const text = encodeURIComponent("Bonjour KESHIUNTA, I'd love to learn more about your collection.");
  return (
    <motion.a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-4 text-sm font-medium text-white shadow-2xl shadow-[#25D366]/30 md:bottom-8 md:right-8"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <MessageCircle className="h-5 w-5 fill-white" />
      <span className="hidden text-[11px] uppercase tracking-[0.2em] sm:inline">Chat with us</span>
    </motion.a>
  );
}