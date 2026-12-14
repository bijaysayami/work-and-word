import prabhu from "@/assets/portfolio-prabhu-insurance-updated.png.asset.json";
import smartpaani from "@/assets/portfolio-smartpaani.png.asset.json";
import himalaya from "@/assets/portfolio-himalaya-guides.png.asset.json";
import dignity from "@/assets/portfolio-dignity-initiative.png.asset.json";
import genesis from "@/assets/portfolio-genesis-entertainment-v2.jpg.asset.json";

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
  { name: "Genesis Entertainment", industry: "Entertainment & Events", description: "Premium entertainment for private functions, corporate events, venues, hotels, clubs, festivals and weddings, with experienced DJs and tribute artists.", domain: "genesisent.com.au", image: genesis.url, href: "https://genesisent.com.au/" },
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

// Owner-supplied client testimonials, quoted verbatim.
export const testimonials = [
  {
    quote:
      "Working with Codeilo Solutions has been a positive experience. They understood our requirements well and helped us bring our ideas to life through a professional website. What we appreciate most is their willingness to listen, understand our needs, and provide support whenever required. It's been great having a reliable technology partner.",
    name: "Rup Sunar",
    role: "Chairman, Dignity Initiative",
  },
  {
    quote:
      "Codeilo Solutions has been a dependable technology partner for us. Their team understands the technical requirements, responds well to feedback, and is always willing to find practical solutions. We appreciate their commitment to delivering quality work and providing ongoing support. It's reassuring to work with a team that takes ownership of its responsibilities.",
    name: "Nilhari Nepal",
    role: "IT Head, Prabhu Insurance",
  },
  {
    quote:
      "From the initial discussions to the final delivery, the team at Codeilo Solutions has been easy to work with. They took the time to understand what we wanted and translated our requirements into a website that serves our needs. Their collaborative approach and attention to detail made the overall experience smooth and comfortable.",
    name: "Jyostna Lama Khadka",
    role: "General Manager, Smart Paani",
  },
];
