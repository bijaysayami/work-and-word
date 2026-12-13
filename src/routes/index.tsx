import { createFileRoute } from "@tanstack/react-router";
import { Nav, ScrollProgress, Hero, Capabilities, Approach, Work, Clients, Testimonials, Contact } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Codeilo Solutions — We Build What Moves Business Forward" },
      { name: "description", content: "Web, mobile, digital marketing and AI solutions from Kathmandu, Nepal. See our work, clients and testimonials." },
      { property: "og:title", content: "Codeilo Solutions" },
      { property: "og:description", content: "Web, mobile, growth marketing and AI from Kathmandu, Nepal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <ScrollProgress />
      <Hero />
      <Capabilities />
      <Approach />
      <Work />
      <Clients />
      <Testimonials />
      <Contact />
    </main>
  );
}
