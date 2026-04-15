"use client";

import React, { useEffect, useRef, useState } from "react";

// Hook for scroll animations on homepage sections
const useScrollAnimation = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(
      "[data-animate]",
    ) as NodeListOf<HTMLElement>;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animationType =
              entry.target.getAttribute("data-animate") || "fade-in-up";
            entry.target.classList.add(`animate-${animationType}`);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    elements.forEach((element) => {
      element.classList.add("opacity-0");
      observer.observe(element);
    });

    return () => {
      elements.forEach((element) => observer.unobserve(element));
    };
  }, []);
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentCard, setCurrentCard] = useState(0);

  const projects = [
    {
      id: 1,
      title: "DariScript",
      image: "/screencapture-dariscript-acture-co-2026-04-15-23_28_58.png",
    },
    {
      id: 2,
      title: "CleanTab",
      image: "/screencapture-cleantab-acture-co-2026-04-15-23_29_17.png",
    },
    {
      id: 3,
      title: "Acture",
      image: "/screencapture-acture-co-2026-04-15-23_28_38.png",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % projects.length);
    }, 3000); // Change card every 3 seconds

    return () => clearInterval(interval);
  }, [projects.length]);

  useScrollAnimation();

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 right-0 left-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            <div className="font-display text-lg font-bold tracking-tight text-[#b7a0ff]">
              THE MIDNIGHT EDITORIAL
            </div>
            <div className="flex items-center gap-8">
              <div className="hidden items-center justify-center gap-8 md:flex">
                <a
                  href="#work"
                  className="text-sm font-medium text-white/60 transition-colors hover:text-[#b7a0ff]"
                >
                  Projects
                </a>
                <a
                  href="#services"
                  className="text-sm font-medium text-white/60 transition-colors hover:text-[#b7a0ff]"
                >
                  Services
                </a>
                <a
                  href="#contact"
                  className="text-sm font-medium text-white/60 transition-colors hover:text-[#b7a0ff]"
                >
                  Contact
                </a>
              </div>
              <button className="btn-primary rounded-full px-6 py-2 text-sm font-semibold">
                Let's Talk
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Editorial Design */}
      <section className="relative overflow-visible bg-black px-6 pt-20 pb-20 sm:px-8 sm:pt-24 sm:pb-32 lg:px-12 lg:pt-28 lg:pb-40">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-start gap-8 sm:gap-16 lg:grid-cols-2 lg:gap-24">
            {/* Left Column: Main Content */}
            <div className="flex flex-col justify-start space-y-8 sm:space-y-12">
              {/* Main Headline - Bold and Impactful */}
              <h1
                className="font-display text-6xl leading-[1.05] font-black tracking-tight text-white sm:text-7xl lg:text-8xl"
                data-animate="fade-in-up"
              >
                DESIGN &
                <br className="hidden sm:block" />
                <span className="text-[#b7a0ff]">TECHNOLOGY</span>
                <br className="hidden sm:block" />
                ALIGNED
              </h1>

              {/* Subheading */}
              <p
                className="max-w-lg text-base leading-relaxed font-light text-white/60 sm:text-lg"
                data-animate="fade-in-up"
              >
                Building digital products that balance strategy, craft, and
                impact. I work with brands to create interfaces that perform.
              </p>

              {/* Quick Details */}
              <div className="space-y-8 pt-4" data-animate="fade-in-up">
                <div className="grid grid-cols-2 gap-12">
                  <div>
                    <div className="mb-3 text-xs font-semibold tracking-widest text-[#b7a0ff] uppercase">
                      Specializing in
                    </div>
                    <div className="text-sm font-light text-white/70">
                      Web Design, Product Design
                    </div>
                  </div>
                  <div>
                    <div className="mb-3 text-xs font-semibold tracking-widest text-[#b7a0ff] uppercase">
                      Based in
                    </div>
                    <div className="text-sm font-light text-white/70">
                      Morocco
                    </div>
                  </div>
                </div>

                {/* Status indicator */}
                <div className="flex items-center gap-2 border-t border-white/10 pt-4">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-[#b7a0ff]"></div>
                  <span className="text-xs font-medium tracking-widest text-white/50 uppercase">
                    Available for Projects
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Stacked Project Cards */}
            <div
              className="relative flex w-full flex-col items-center"
              data-animate="fade-in-right"
            >
              <div className="relative aspect-video w-full max-w-lg">
                {projects.map((project, index) => {
                  const isActive = index === currentCard;
                  const isNext = index === (currentCard + 1) % projects.length;
                  const isPrev =
                    index ===
                    (currentCard - 1 + projects.length) % projects.length;

                  let transform = "";
                  let zIndex = 1;
                  let opacity = 0.3;

                  if (isActive) {
                    transform =
                      "translateX(0px) translateY(0px) rotate(0deg) scale(1)";
                    zIndex = 4;
                    opacity = 1;
                  } else if (isNext) {
                    transform =
                      "translateX(6px) translateY(6px) rotate(1deg) scale(0.96)";
                    zIndex = 3;
                    opacity = 0.8;
                  } else if (isPrev) {
                    transform =
                      "translateX(-6px) translateY(-6px) rotate(-1deg) scale(0.92)";
                    zIndex = 2;
                    opacity = 0.6;
                  } else {
                    transform =
                      "translateX(0px) translateY(12px) rotate(0deg) scale(0.88)";
                    zIndex = 1;
                    opacity = 0.4;
                  }

                  return (
                    <div
                      key={project.id}
                      className="absolute inset-0 transition-all duration-700 ease-in-out"
                      style={{
                        transform,
                        zIndex,
                        opacity,
                      }}
                    >
                      <div className="relative h-full w-full">
                        {/* Card Shadow */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#b7a0ff]/20 to-[#b7a0ff]/5 blur-xl"></div>

                        {/* Main Card */}
                        <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
                          <div className="absolute right-0 bottom-0 left-0 p-4">
                            <p className="text-sm font-medium tracking-widest text-[#b7a0ff]">
                              {project.title}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Navigation Dots */}
              <div className="mt-8 flex justify-center gap-3 sm:mt-12">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentCard(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === currentCard
                        ? "w-6 bg-[#b7a0ff]"
                        : "w-2 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to project ${index + 1}`}
                  />
                ))}
              </div>

              {/* CTA Section - Below dots */}
              <div
                className="mt-12 w-full text-center sm:mt-16"
                data-animate="fade-in-up"
              >
                <p className="mb-6 text-sm text-white/70 sm:text-base">
                  Want your website to look like this?
                </p>
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <button className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-transform duration-300 hover:scale-105 sm:px-8 sm:py-3">
                    Let's Build It
                  </button>
                  <button className="btn-secondary rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300 hover:bg-white/10 sm:px-8 sm:py-3">
                    View My Work
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle background elements */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-[#b7a0ff]/5 blur-3xl" />
        <div className="absolute bottom-20 -left-20 h-60 w-60 rounded-full bg-[#b7a0ff]/3 blur-3xl" />
      </section>

      {/* Services Section - Asymmetrical Layout */}
      <section
        id="services"
        className="relative border-t border-white/10 px-6 py-32 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          {/* Section header - right aligned */}
          <div
            className="mb-24 lg:ml-auto lg:max-w-2xl lg:pr-0"
            data-animate="fade-in-up"
          >
            <p className="mb-4 text-xs font-medium tracking-widest text-[#b7a0ff] uppercase">
              Expertise
            </p>
            <h2 className="text-large font-display mb-6 font-bold">
              What I specialize in
            </h2>
            <p className="text-lg leading-relaxed text-white/60">
              From strategic direction to pixel-perfect execution. I build
              digital experiences that work as hard as they look.
            </p>
          </div>

          {/* Services Grid - 2 columns */}
          <div className="mb-12 grid gap-12 md:grid-cols-2">
            {/* Service 1 */}
            <div
              className="border-l border-[#b7a0ff]/30 pl-8"
              data-animate="fade-in-left"
            >
              <h3 className="font-display mb-3 text-2xl font-semibold">
                Websites
              </h3>
              <p className="leading-relaxed text-white/60">
                Premium, high-converting websites built with strategy. Whether
                you need a business site, portfolio, or landing page—designed to
                impress and perform.
              </p>
            </div>

            {/* Service 2 */}
            <div
              className="border-l border-[#b7a0ff]/30 pl-8"
              data-animate="fade-in-right"
            >
              <h3 className="font-display mb-3 text-2xl font-semibold">
                Redesigns
              </h3>
              <p className="leading-relaxed text-white/60">
                Transform outdated digital presence into modern, fast, and
                conversion-focused experiences. Brand refresh or complete
                rebuild—I deliver modern results.
              </p>
            </div>

            {/* Service 3 */}
            <div
              className="border-l border-[#b7a0ff]/30 pl-8"
              data-animate="fade-in-left"
            >
              <h3 className="font-display mb-3 text-2xl font-semibold">
                Landing Pages
              </h3>
              <p className="leading-relaxed text-white/60">
                High-converting landing pages designed with psychology and
                strategy at the core. Every element earns its place. Built to
                move users toward your goal.
              </p>
            </div>

            {/* Service 4 */}
            <div
              className="border-l border-[#b7a0ff]/30 pl-8"
              data-animate="fade-in-right"
            >
              <h3 className="font-display mb-3 text-2xl font-semibold">
                Strategy
              </h3>
              <p className="leading-relaxed text-white/60">
                Web strategy, UX consulting, and digital direction. I work with
                brands to align design with business goals and user needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition - Minimalist */}
      <section className="border-t border-white/10 px-6 py-32 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          {/* Left section - headline */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <div data-animate="fade-in-left">
              <p className="mb-4 text-xs font-medium tracking-widest text-[#b7a0ff] uppercase">
                Why Work With Me
              </p>
              <h2 className="text-large font-display font-bold">
                Strategic thinking.
                <br />
                Premium execution.
              </h2>
            </div>

            {/* Right section - values list */}
            <div className="space-y-12">
              <div data-animate="fade-in-right">
                <h3 className="font-display mb-3 text-lg font-semibold">
                  Design with strategy
                </h3>
                <p className="text-white/60">
                  Not just aesthetics. Every decision serves your business goals
                  and user behavior. Beautiful and effective.
                </p>
              </div>

              <div data-animate="fade-in-right">
                <h3 className="font-display mb-3 text-lg font-semibold">
                  Performance built-in
                </h3>
                <p className="text-white/60">
                  Fast sites rank better and convert better. Speed isn't an
                  afterthought—it's foundational.
                </p>
              </div>

              <div data-animate="fade-in-right">
                <h3 className="font-display mb-3 text-lg font-semibold">
                  Local expertise, global reach
                </h3>
                <p className="text-white/60">
                  Based in Morocco with international experience. I understand
                  local market nuances and global standards.
                </p>
              </div>

              <div data-animate="fade-in-right">
                <h3 className="font-display mb-3 text-lg font-semibold">
                  Clear communication
                </h3>
                <p className="text-white/60">
                  Responsive, transparent, collaborative. You'll always know
                  what's happening and why.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="border-t border-white/10 bg-white/2 px-6 py-32 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div data-animate="fade-in-up">
              <p className="mb-4 text-xs font-medium tracking-widest text-[#b7a0ff] uppercase">
                Process
              </p>
              <h2 className="text-large font-display font-bold">
                How we work together
              </h2>
            </div>
            <p
              className="text-lg leading-relaxed text-white/60 lg:col-span-2"
              data-animate="fade-in-up"
            >
              A clear, collaborative process from strategy to launch. I keep you
              informed and involved every step of the way.
            </p>
          </div>

          {/* Timeline */}
          <div className="max-w-2xl space-y-16">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "Understanding your business, goals, audience, and vision.",
              },
              {
                step: "02",
                title: "Strategy & Design",
                desc: "Creating strategic designs you'll love, with iteration until perfect.",
              },
              {
                step: "03",
                title: "Development",
                desc: "Building with clean code, modern tools, and regular communication.",
              },
              {
                step: "04",
                title: "Testing & Launch",
                desc: "Rigorous testing, optimization, and smooth deployment.",
              },
              {
                step: "05",
                title: "Support",
                desc: "Post-launch analytics setup and optimization guidance.",
              },
            ].map((item, idx) => (
              <div
                key={item.step}
                className="flex gap-8"
                data-animate="fade-in-up"
              >
                <div className="font-display flex-shrink-0 text-2xl font-bold text-[#b7a0ff]">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-display mb-2 text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-white/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work / Portfolio Section */}
      <section
        id="work"
        className="border-t border-white/10 px-6 py-32 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-16" data-animate="fade-in-up">
            <p className="mb-4 text-xs font-medium tracking-widest text-[#b7a0ff] uppercase">
              Selected Work
            </p>
            <h2 className="text-large font-display max-w-2xl font-bold">
              Recent projects & case studies
            </h2>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-12 md:grid-cols-2">
            {/* Project 1 */}
            <a href="#" className="group" data-animate="fade-in-left">
              <div className="mb-6 aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-[#b7a0ff]/20 to-blue-600/20">
                <div className="h-full w-full" />
              </div>
              <h3 className="font-display mb-2 text-2xl font-semibold transition-colors group-hover:text-[#b7a0ff]">
                SaaS Landing Page
              </h3>
              <p className="mb-4 text-white/60">
                Premium landing page for B2B SaaS targeting global and MENA
                markets. 40% improvement in conversion rate.
              </p>
              <div className="flex gap-3 text-sm text-white/40">
                <span>Design</span>
                <span>•</span>
                <span>Development</span>
              </div>
            </a>

            {/* Project 2 */}
            <a href="#" className="group" data-animate="fade-in-right">
              <div className="mb-6 aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-[#b7a0ff]/20 to-blue-600/20">
                <div className="h-full w-full" />
              </div>
              <h3 className="font-display mb-2 text-2xl font-semibold transition-colors group-hover:text-[#b7a0ff]">
                E-Commerce Redesign
              </h3>
              <p className="mb-4 text-white/60">
                Complete redesign and rebuild. Modern, fast, and
                conversion-optimized for a luxury fashion brand.
              </p>
              <div className="flex gap-3 text-sm text-white/40">
                <span>Strategy</span>
                <span>•</span>
                <span>Development</span>
              </div>
            </a>

            {/* Project 3 */}
            <a href="#" className="group" data-animate="fade-in-left">
              <div className="mb-6 aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-[#b7a0ff]/20 to-blue-600/20">
                <div className="h-full w-full" />
              </div>
              <h3 className="font-display mb-2 text-2xl font-semibold transition-colors group-hover:text-[#b7a0ff]">
                Corporate Website
              </h3>
              <p className="mb-4 text-white/60">
                Professional corporate site for consulting firm. Clean,
                credible, and built for lead generation.
              </p>
              <div className="flex gap-3 text-sm text-white/40">
                <span>Design</span>
                <span>•</span>
                <span>Development</span>
              </div>
            </a>

            {/* Project 4 */}
            <a href="#" className="group" data-animate="fade-in-right">
              <div className="mb-6 aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-[#b7a0ff]/20 to-blue-600/20">
                <div className="h-full w-full" />
              </div>
              <h3 className="font-display mb-2 text-2xl font-semibold transition-colors group-hover:text-[#b7a0ff]">
                Creative Agency Portfolio
              </h3>
              <p className="mb-4 text-white/60">
                Beautiful portfolio showcase. Modern, fast, and designed to
                engage and impress clients.
              </p>
              <div className="flex gap-3 text-sm text-white/40">
                <span>Design</span>
                <span>•</span>
                <span>Animation</span>
              </div>
            </a>
          </div>

          {/* View all link */}
          <div
            className="mt-16 border-t border-white/10 pt-12"
            data-animate="fade-in-up"
          >
            <a
              href="#"
              className="inline-block text-white transition-colors hover:text-[#b7a0ff]"
            >
              View full portfolio <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-white/10 px-6 py-32 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">
            {/* Contact Info */}
            <div data-animate="fade-in-left">
              <p className="mb-6 text-xs font-medium tracking-widest text-[#b7a0ff] uppercase">
                Contact
              </p>
              <h2 className="text-large font-display mb-8 font-bold">
                Get in touch
              </h2>

              <div className="space-y-8">
                <div>
                  <p className="mb-2 text-sm font-medium tracking-wider text-white/50 uppercase">
                    Email
                  </p>
                  <a
                    href="mailto:hello@midnighteditorial.com"
                    className="text-xl transition-colors hover:text-[#b7a0ff]"
                  >
                    hello@midnighteditorial.com
                  </a>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium tracking-wider text-white/50 uppercase">
                    Location
                  </p>
                  <p className="text-xl">Casablanca, Morocco</p>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium tracking-wider text-white/50 uppercase">
                    Availability
                  </p>
                  <p className="text-xl">Actively taking new projects</p>
                </div>

                <div className="border-t border-white/10 pt-8">
                  <p className="text-sm text-white/60">
                    I typically respond within 24 hours. Let's discuss your
                    project, timeline, and vision.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div data-animate="fade-in-right">
              <form className="space-y-8">
                <div>
                  <label className="mb-3 block text-sm font-medium tracking-wider text-white uppercase">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full border-b border-white/20 bg-transparent px-4 py-3 text-white placeholder:text-white/30 focus:border-[#b7a0ff] focus:ring-0"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-medium tracking-wider text-white uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full border-b border-white/20 bg-transparent px-4 py-3 text-white placeholder:text-white/30 focus:border-[#b7a0ff] focus:ring-0"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-medium tracking-wider text-white uppercase">
                    Project Details
                  </label>
                  <textarea
                    rows={5}
                    className="w-full border-b border-white/20 bg-transparent px-4 py-3 text-white placeholder:text-white/30 focus:border-[#b7a0ff] focus:ring-0"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary mt-8 w-full rounded-full py-3 font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div
            className="mb-12 grid grid-cols-1 gap-8 border-b border-white/10 pb-12 md:grid-cols-3 md:gap-16"
            data-animate="fade-in-up"
          >
            <div>
              <p className="font-display text-lg font-bold">
                MIDNIGHT EDITORIAL
              </p>
              <p className="mt-2 text-sm text-white/50">
                Premium web design and strategy for ambitious brands.
              </p>
            </div>

            <div>
              <p className="mb-4 text-xs font-medium tracking-wider text-white/50 uppercase">
                Links
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#work"
                    className="text-sm text-white/70 transition-colors hover:text-[#b7a0ff]"
                  >
                    Work
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-sm text-white/70 transition-colors hover:text-[#b7a0ff]"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-sm text-white/70 transition-colors hover:text-[#b7a0ff]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-medium tracking-wider text-white/50 uppercase">
                Social
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm text-white/70 transition-colors hover:text-[#b7a0ff]"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-white/70 transition-colors hover:text-[#b7a0ff]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-white/70 transition-colors hover:text-[#b7a0ff]"
                  >
                    Dribbble
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-6 text-sm text-white/40 md:flex-row">
            <p>© 2024 Midnight Editorial. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="transition-colors hover:text-[#b7a0ff]">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-[#b7a0ff]">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
