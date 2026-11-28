import React from 'react';

const differentiators = [
  {
    number: "01",
    title: "Full-Cycle Ownership",
    subtitle: "From Concept to Live Deployment",
    description: "No dealing with fragmented freelancers or finger-pointing between frontend and backend. I handle UI design translation, RESTful API design, database schemas, payment integrations, and cloud hosting end-to-end.",
    badge: "End-to-End"
  },
  {
    number: "02",
    title: "Production-Grade Architecture",
    subtitle: "No Fragile Tutorial Code",
    description: "Every build includes secure JWT auth, input validation, webhook verification, optimized SQL/NoSQL queries, and clean modular code that doesn't break when your user base grows.",
    badge: "Scalability"
  },
  {
    number: "03",
    title: "Direct & Transparent Delivery",
    subtitle: "Zero Ghosting, Fast Turnarounds",
    description: "Daily async updates, clear GitHub commits, and direct communication over WhatsApp or Slack. Plus, 14 days of complimentary post-launch support to guarantee zero deployment friction.",
    badge: "Reliability"
  }
];

const WhyHireMe = () => {
  return (
    <section className="w-full py-20 bg-white border-t border-zinc-200 text-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-700 bg-zinc-100 px-3.5 py-1.5 rounded-full border border-zinc-200 mb-3">
            The Freelance Difference
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Why Founders & Teams Choose Me
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
            I don't just write syntax — I solve technical bottlenecks, protect your launch deadlines, and build systems that make your business money.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {differentiators.map((item) => (
            <div
              key={item.number}
              className="relative p-7 rounded-2xl bg-zinc-50/80 border border-zinc-200/80 hover:border-zinc-300 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono font-bold text-zinc-400 group-hover:text-zinc-950 transition-colors">
                    {item.number}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-zinc-200/60 text-zinc-700 text-[10px] font-mono font-semibold">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-950 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-emerald-600 mt-0.5">
                  {item.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mt-3">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyHireMe;
