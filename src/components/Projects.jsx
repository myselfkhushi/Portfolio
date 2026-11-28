import React, { useState } from 'react';
import bazarImg from '../assets/Portfolio/bazario.png';
import urbanImg from '../assets/Portfolio/urban.png';
import backpackImg from '../assets/Portfolio/backpack.png';
import feniImg from '../assets/Portfolio/feni.png';
import pharmaImg from '../assets/Portfolio/pharma.png';
import orafolImg from '../assets/Portfolio/orafol.png';
import gulfImg from '../assets/Portfolio/gulf.png';


const projects = [
  {
    id: 1,
    title: "Feni Finance",
    urlSlug: "feni.finance",
    shortDesc: "Scalable fintech web application handling automated loan applications, secure digital payment processing, and real-time transaction analytics.",
    fullDesc: "Engineered a high-concurrency fintech solution with secure RESTful APIs, bank-grade JWT authentication, and automated payment gateway webhooks for real-time loan approval workflows and financial reporting.",
    highlights: ["Payments", "JWT Auth & RBAC", "Automated Loans"],
    tags: ["Node.js", "Express", "MongoDB", "Stripe API", "JWT Auth", "React.js"],
    image: feniImg,
    imageStyle: "object-contain",
    liveUrl: "https://www.feni.finance/"
  },
  {
    id: 2,
    title: "Urban Nest Interiors",
    urlSlug: "urbannestinteriors.co.uk",
    shortDesc: "High-conversion luxury architecture and interior showcase with sub-second page loads and automated CRM lead capture.",
    fullDesc: "Developed a premium portfolio web application optimizing high-resolution 3D architectural renders for maximum PageSpeed, integrated with instant customer consultation funnels.",
    highlights: ["95+ PageSpeed", "3D Asset Optimization", "Automated Funnels"],
    tags: ["React.js", "TailwindCSS", "Asset Pipeline", "CRM Automation"],
    image: urbanImg,
    imageStyle: "object-contain",
    liveUrl: "https://urbannestinteriors.co.uk/"
  },
  {
    id: 3,
    title: "Backpack Wander",
    urlSlug: "backpackwander.com",
    shortDesc: "SEO-engineered travel publication and gear portal architected for high organic search traffic and modular content.",
    fullDesc: "Built an editorial portal featuring structured schema markup, dynamic metadata pipelines, and responsive content modules that maximize search rankings and reader engagement.",
    highlights: ["SEO Architecture", "Dynamic Metadata", "Modular Content"],
    tags: ["React.js", "Node.js", "SEO Engine", "TailwindCSS"],
    image: backpackImg,
    imageStyle: "object-contain",
    liveUrl: "https://www.backpackwander.com/"
  },
  {
    id: 4,
    title: "Pharmdlive",
    urlSlug: "pharmdlive.com",
    shortDesc: "Telepharmacy and e-healthcare network connecting patients with licensed pharmacies for digital prescriptions and rapid delivery.",
    fullDesc: "Architected a HIPAA-conscious full-stack platform featuring secure prescription uploads, automated pharmacy dispatch routing, and seamless payment gateway integration.",
    highlights: ["Digital Prescriptions", "Order Dispatch Routing", "Payment Integration"],
    tags: ["Node.js", "Express", "REST APIs", "MongoDB", "Razorpay / Stripe", "React.js"],
    image: pharmaImg,
    imageStyle: "object-contain",
    liveUrl: "https://pharmdlive.com/"
  },
  {
    id: 5,
    title: "Orafol Front",
    urlSlug: "orafol-front.missio.io",
    shortDesc: "Enterprise marketing automation dashboard with real-time campaign analytics, webhook pipelines, and third-party integrations.",
    fullDesc: "Designed and built an interactive analytics UI with zero rendering latency, automated webhook event ingestion, and modular REST middleware for marketing campaign tracking.",
    highlights: ["Real-time Analytics", "Webhook Ingestion", "Enterprise Dashboards"],
    tags: ["React.js", "Node.js", "REST APIs", "Analytics", "TailwindCSS"],
    image: orafolImg,
    imageStyle: "object-contain ",
    liveUrl: "https://orafol-front.missio.io/"
  },
  {
    id: 6,
    title: "Gulf EL",
    urlSlug: "gulf-el.com",
    shortDesc: "Regional electronics e-commerce store with high-throughput product catalogs, multi-currency checkout, and order tracking.",
    fullDesc: "Engineered a scalable e-commerce infrastructure supporting 1000+ SKUs, sub-second indexed search, cross-border shipping calculation, and multi-currency checkout flows.",
    highlights: ["1000+ SKU Catalog", "Multi-Currency Checkout", "Fast Indexed Search"],
    tags: ["Node.js", "Express", "PostgreSQL / MongoDB", "Payment Gateway", "React.js"],
    image: gulfImg,
    imageStyle: "object-contain",
    liveUrl: "https://www.gulf-el.com/"
  }
];

const Projects = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="w-full py-24 bg-zinc-50 border-t border-zinc-200 text-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-700 bg-white px-3.5 py-1.5 rounded-full border border-zinc-300/50 mb-3">Featured Work</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">Production Projects</h2>
          <p className="text-zinc-500 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
            Real-world full-stack web applications engineered with clean code architectures, responsive interfaces, and production-tested tools.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <div key={project.id} className="rounded-2xl bg-white border border-zinc-200 hover:border-zinc-300 overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-zinc-950/10 transition-all duration-500 ease-out flex flex-col justify-between group shadow-xl">
                <div>
                  {/* Browser Mockup Header */}
                  <div className="px-4 py-2.5 bg-gradient-to-b from-zinc-50 to-zinc-200/80 border-b border-zinc-300 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 w-1/4">
                      <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]"></span>
                      <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]"></span>
                      <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]"></span>
                    </div>
                    <div className="flex-1 max-w-[200px] flex justify-center">
                      <div className="w-full px-3 py-1 rounded-md bg-white border border-zinc-300 text-[10px] text-center font-medium text-zinc-600 truncate shadow-sm">
                        <span className="opacity-50 mr-1 text-zinc-400">
                          <svg className="w-2.5 h-2.5 inline-block -mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" /></svg>
                        </span>
                        {project.urlSlug}
                      </div>
                    </div>
                    <div className="w-1/4 flex justify-end">
                      <span className="flex items-center gap-1 text-[10px] font-mono text-zinc-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                      </span>
                    </div>
                  </div>

                  {/* Image Preview */}
                  <div className="w-full h-52 sm:h-56 overflow-hidden bg-zinc-50 border-b border-zinc-200/80 relative">
                    <img src={project.image} alt={project.title} className={`w-full h-full ${project.imageStyle} group-hover:scale-105 transition-transform duration-700 ease-out`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-100/80 via-transparent to-transparent pointer-events-none"></div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div>
                      <h3 className="text-xl font-bold text-zinc-950 tracking-tight transition-colors">{project.title}</h3>
                      <div className="flex flex-wrap gap-1 mt-2 min-h-[26px]">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-zinc-100 text-zinc-600 border border-zinc-200/60 leading-tight">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 min-h-[4rem]">
                      <p className={`text-sm text-zinc-500 leading-relaxed ${isExpanded ? '' : 'line-clamp-3'}`}>
                        {isExpanded ? project.fullDesc : project.shortDesc}
                      </p>
                    </div>
                    <button onClick={() => toggleExpand(project.id)} className="mt-2 text-xs font-semibold text-zinc-700 hover:text-zinc-950 underline underline-offset-4 cursor-pointer transition-colors">
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  </div>
                </div>
                {/* Footer */}
                <div className="p-6 pt-0">
                  <hr className="border-zinc-200/80 mb-4" />
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="w-full py-3 px-4 rounded-xl bg-zinc-950 text-white font-bold text-sm hover:bg-zinc-800 transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg cursor-pointer group/btn">
                    <span>Live Demo</span>
                    <svg className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
