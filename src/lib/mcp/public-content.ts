import { content } from "@/content";
export const publicSiteSummary = () => ({
  brand: content.brand, slogan: content.slogan, service: content.service,
  description: content.home.subtitle,
  services: content.home.cuidamos.itens.map(({ label }) => label),
});
export const publicFaq = () => content.faq.map(({ q, a }) => ({ question: q, answer: a }));
export const publicPages = () => [
  { path: "/", title: content.home.title, description: content.home.description },
  ...Object.entries(content.pages)
    .filter(([path]) => !["/login", "/reset-password", "/.lovable/oauth/consent"].includes(path))
    .map(([path, { title, description }]) => ({ path, title, description })),
];