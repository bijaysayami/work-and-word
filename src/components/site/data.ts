import fintech from "@/assets/work-fintech.jpg.asset.json";
import ecommerce from "@/assets/work-ecommerce.jpg.asset.json";
import ai from "@/assets/work-ai.jpg.asset.json";
import mobile from "@/assets/work-mobile.jpg.asset.json";

// SAMPLE CONTENT — replace with real Codeilo projects, clients and testimonials.
export const projects = [
  { name: "Sample Project — Finance Dashboard", industry: "Fintech", services: ["Web App", "UI/UX"], description: "A real-time analytics portal turning complex financial data into clear decisions.", tech: ["React", "Laravel", "Node.js"], image: fintech.url, href: "#contact" },
  { name: "Sample Project — Retail Store", industry: "E-commerce", services: ["E-commerce", "SEO"], description: "A high-converting online store with a seamless checkout across devices.", tech: ["WooCommerce", "WordPress", "PHP"], image: ecommerce.url, href: "#contact" },
  { name: "Sample Project — AI Assistant", industry: "Customer Service", services: ["AI Chatbot", "Automation"], description: "An intelligent assistant that answers customers 24/7 and automates routine support.", tech: ["Next.js", "AI", "Node.js"], image: ai.url, href: "#contact" },
  { name: "Sample Project — Travel App", industry: "Tourism", services: ["Mobile App", "UI/UX"], description: "A cross-platform booking app connecting travellers with experiences in Nepal.", tech: ["React Native", "Laravel"], image: mobile.url, href: "#contact" },
];

export const clients = ["Client One", "Himal Group", "Sample Bank", "Everest Retail", "Client Five", "Summit Travels", "Sample Edu", "Valley Health"];

export const testimonials = [
  { quote: "Codeilo understood our business before writing a single line of code. The platform they built changed how we operate.", name: "Sample Client", role: "CEO, Sample Company" },
  { quote: "Fast, thoughtful and genuinely creative. Our new website brought in more enquiries in the first month than the previous year.", name: "Sample Client", role: "Marketing Head, Sample Retail" },
  { quote: "Their automation work saved our team hours every single day. A true long-term technology partner.", name: "Sample Client", role: "Operations Director, Sample Group" },
];
