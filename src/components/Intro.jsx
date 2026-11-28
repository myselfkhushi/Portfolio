import React from 'react';
import profileImg from '../assets/Portfolio/khushi.jpg';

const Intro = () => {
  return (
    <section id="intro" className="relative w-full min-h-screen bg-white text-zinc-900 flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Ambient background soft light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-zinc-800/20 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Bio & CTAs */}
        <div className="md:col-span-7 flex flex-col items-start space-y-6">
          
          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Experience Badge - Highlighted */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-zinc-950 to-zinc-800 text-white text-xs font-bold shadow-lg shadow-zinc-950/20 border border-zinc-700/50">
              <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>2+ Years Experience</span>
            </div>

            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-zinc-200/50 text-xs font-medium text-zinc-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Available for Freelance Builds (Fast Turnaround)</span>
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-950 leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-600">Khushi</span>
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-zinc-700">
              Full-Stack Freelance Engineer
            </p>
          </div>

          {/* Authentic, client-focused bio */}
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl">
            I architect and ship production-ready web apps, custom business systems, and fast MVPs. Focused on solving complex product challenges with scalable backend architectures, clean REST APIs, and intuitive user experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="https://wa.me/918824844619?text=Hi%20Khushi,%20I%20saw%20your%20portfolio.%20I%20have%20a%20web%20app%20project%20I'd%20like%20to%20discuss."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all active:scale-95 shadow-lg shadow-emerald-600/20"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-950 text-white font-bold text-sm hover:bg-zinc-800 transition-all active:scale-95 shadow-lg shadow-zinc-950/10"
            >
              <span>Explore Builds</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/90 text-zinc-800 font-semibold text-sm border border-zinc-200/50 hover:bg-zinc-100 hover:text-zinc-950 transition-all active:scale-95 shadow-sm"
            >
              <span>Get In Touch</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Social Links Bar */}
          <div className="flex items-center gap-5 pt-4 border-t border-zinc-200/80 w-full max-w-md">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Connect:</span>
            
            <a
              href="https://github.com/myselfkhushi"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/khushi-kumari-aa646030a/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:khushikumari882484@gmail.com"
              className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Email</span>
            </a>
          </div>

        </div>

        {/* Right Column: Professional Developer Profile Card */}
        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="w-full max-w-xs sm:max-w-sm rounded-2xl bg-white border border-zinc-200/50 shadow-2xl overflow-hidden hover:-translate-y-1.5 transition-all duration-300 group">
            
            {/* Window Chrome Header Bar (MacBook Style) */}
            <div className="px-4 py-2.5 bg-gradient-to-b from-zinc-50 to-zinc-200/80 border-b border-zinc-300 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 w-1/4">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]"></span>
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]"></span>
                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]"></span>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-6 py-0.5 rounded border border-zinc-300/60 bg-white/60 text-[10px] font-mono text-zinc-500 tracking-wide shadow-sm">
                  khushi.dev
                </div>
              </div>
              <div className="w-1/4 flex justify-end">
                <span className="text-[10px] text-zinc-400 font-mono">MERN</span>
              </div>
            </div>

            {/* Profile Image */}
            <div className="relative w-full aspect-square overflow-hidden bg-zinc-100">
              <img
                src={profileImg}
                alt="Khushi - Full Stack MERN Developer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Card Info Footer */}
            <div className="p-4 bg-white border-t border-zinc-200/80">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-zinc-950 text-base">Khushi</h3>
                  <p className="text-xs text-zinc-600 font-medium">Full-Stack Freelance Engineer</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-600 font-semibold">
                  Available
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-zinc-600">
                <span className="px-2 py-0.5 rounded bg-zinc-100/70 border border-zinc-200/50">React</span>
                <span className="px-2 py-0.5 rounded bg-zinc-100/70 border border-zinc-200/50">Node.js</span>
                <span className="px-2 py-0.5 rounded bg-zinc-100/70 border border-zinc-200/50">REST APIs</span>
                <span className="px-2 py-0.5 rounded bg-zinc-100/70 border border-zinc-200/50">SQL/NoSQL</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Intro;





