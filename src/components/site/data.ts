import prabhu from "@/assets/portfolio-prabhu-insurance.png.asset.json";
import smartpaani from "@/assets/portfolio-smartpaani.png.asset.json";
import himalaya from "@/assets/portfolio-himalaya-guides.png.asset.json";
import dignity from "@/assets/portfolio-dignity-initiative.png.asset.json";
import wetc from "@/assets/portfolio-wetc.png.asset.json";

import partnerSmartpaani from "@/assets/partner-smartpaani.png.asset.json";
import partnerNirvana from "@/assets/partner-nirvana-academy.png.asset.json";
import partnerPrabhu from "@/assets/partner-prabhu-insurance.png.asset.json";
import partnerKendriya from "@/assets/partner-kendriya-manandhar-sangha.png.asset.json";
import partnerJagdamba from "@/assets/partner-jagdamba-cement.png.asset.json";
import partnerIcimod from "@/assets/partner-icimod.png.asset.json";

// Owner-supplied portfolio websites; descriptions reflect their public content.
export const projects = [
  { name: "Prabhu Insurance", industry: "Insurance", description: "Insurance products, company information and customer resources for Prabhu Insurance Limited.", domain: "prabhuinsurance.com", image: prabhu.url, href: "https://prabhuinsurance.com/" },
  { name: "SmartPaani", industry: "Water & Sustainability", description: "Water filtration, rainwater harvesting and sustainable water solutions for homes, schools and businesses.", domain: "smartpaani.com", image: smartpaani.url, href: "https://smartpaani.com/" },
  { name: "Top Himalaya Guides", industry: "Travel & Adventure", description: "Mountaineering expeditions, trekking adventures and mountain training with guides from Nepal.", domain: "himalayaguides.com", image: himalaya.url, href: "https://www.himalayaguides.com/" },
  { name: "Dignity Initiative", industry: "Research & Advocacy", description: "Research, publications and initiatives supporting Dalit rights, equality and dignity in Nepal.", domain: "dignityinitiatives.org", image: dignity.url, href: "https://dignityinitiatives.org/" },
  { name: "Water Engineering & Training Centre", industry: "Laboratory & Environment", description: "Laboratory testing, environmental monitoring and training services across water, food and construction materials.", domain: "wetcpl.com", image: wetc.url, href: "https://wetcpl.com/" },
];

// Owner-supplied partner organisations Codeilo has worked with.
export const partners = [
  { name: "SmartPaani", logo: partnerSmartpaani.url },
  { name: "Nirvana Academy", logo: partnerNirvana.url },
  { name: "Prabhu Insurance", logo: partnerPrabhu.url },
  { name: "Kendriya Manandhar Sangha", logo: partnerKendriya.url },
  { name: "Jagdamba Cement", logo: partnerJagdamba.url },
  { name: "ICIMOD", logo: partnerIcimod.url },
];

// SAMPLE CONTENT — replace with real approved testimonials.
export const testimonials = [
  { quote: "Codeilo understood our business before writing a single line of code. The platform they built changed how we operate.", name: "Sample Client", role: "CEO, Sample Company" },
  { quote: "Fast, thoughtful and genuinely creative. Our new website brought in more enquiries in the first month than the previous year.", name: "Sample Client", role: "Marketing Head, Sample Retail" },
  { quote: "Their automation work saved our team hours every single day. A true long-term technology partner.", name: "Sample Client", role: "Operations Director, Sample Group" },
];
