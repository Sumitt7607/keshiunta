import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CartProvider } from "@/components/cart";
import { Landing } from "@/components/landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KESHIUNTA — Luminous Skin, Crafted in Gold" },
      { name: "description", content: "Premium clean cosmetics. Serums, lips, fragrance — formulated for radiance, designed for ritual." },
      { property: "og:title", content: "KESHIUNTA — Luminous Skin, Crafted in Gold" },
      { property: "og:description", content: "Premium clean cosmetics for the modern beauty ritual." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <SmoothScroll />
      <Landing />
    </CartProvider>
  );
}
