"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Bot,
  Activity,
  ShoppingCart,
  Target,
  Building2,
  Landmark,
  Network,
} from "lucide-react";

const industries = [
  {
    id: 6,
    title: "Automotive",
    icon: <Landmark className="w-5 h-5 sm:w-7 sm:h-7" />,
    description: "High-performance, connected infrastructure for automotive innovation.",
    image: "/Industries/Financial Institutions.webp",
  },
  {
    id: 1,
    title: "Automation",
    icon: <Bot className="w-5 h-5 sm:w-7 sm:h-7" />,
    description: "Streamlining operations with intelligent RPA and workflow automation.",
    image: "/Industries/Automation.webp",
  },
  {
    id: 2,
    title: "Health Care",
    icon: <Activity className="w-5 h-5 sm:w-7 sm:h-7" />,
    description: "Secure, compliant cloud solutions for modern patient care and data management.",
    image: "/Industries/Health Care.webp",
  },
  {
    id: 3,
    title: "Retail & eCommerce",
    icon: <ShoppingCart className="w-5 h-5 sm:w-7 sm:h-7" />,
    description: "Scalable architectures to handle peak traffic and personalize shopping experiences.",
    image: "/Industries/Retail_eCommerce.webp",
  },
  {
    id: 4,
    title: "Marketing & Advertising",
    icon: <Target className="w-5 h-5 sm:w-7 sm:h-7" />,
    description: "Data-driven platforms for real-time analytics and global campaign delivery.",
    image: "/Industries/Marketing_Advertising.webp",
  },
  {
    id: 5,
    title: "Real Estate",
    icon: <Building2 className="w-5 h-5 sm:w-7 sm:h-7" />,
    description: "Enterprise-grade real estate technology solutions and property management modernization.",
    image: "/Industries/Corporate Enterprises.webp",
  },
  {
    id: 7,
    title: "End to End IT Consulting",
    icon: <Network className="w-5 h-5 sm:w-7 sm:h-7" />,
    description: "Comprehensive architectural guidance from concept to global deployment.",
    image: "/Industries/End to End IT Consulting.webp",
  },
];

const Industries = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  return (
    <section className="bg-background py-10 sm:py-16 px-4 md:px-8 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-100 blur-[150px] rounded-[100%] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-3 sm:mb-4 shadow-sm"
          >
            Global Impact
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight"
          >
            Industries We{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Transform
            </span>
          </motion.h2>
        </div>

        {/* Smooth GPU-Friendly Expandable Flex Cards */}
        <div className="flex flex-col md:flex-row h-[600px] md:h-[400px] w-full gap-2.5 md:gap-3.5">
          {industries.map((industry, index) => {
            const isActive = hoveredIndex === index;

            return (
              <div
                key={industry.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => setHoveredIndex(index)}
                className={`relative rounded-[1.5rem] sm:rounded-3xl overflow-hidden cursor-pointer select-none transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] transform-gpu ${
                  isActive ? "flex-[3.5] md:flex-[4]" : "flex-[1] md:flex-[1]"
                }`}
                style={{ minWidth: 0, minHeight: 0 }}
              >
                {/* Background Image with Smooth CSS Scale */}
                <div
                  className={`absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                >
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                {/* Clean Legibility Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-slate-950/15"
                      : "bg-gradient-to-b from-slate-950/65 via-slate-900/55 to-slate-950/85"
                  }`}
                />

                {/* Subtle Active Blue Wash */}
                <div
                  className={`absolute inset-0 bg-blue-600/15 transition-opacity duration-500 pointer-events-none ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Inactive Vertical Title (Desktop Only) */}
                <div
                  className={`hidden md:flex absolute inset-x-0 top-6 bottom-24 items-center justify-center pointer-events-none transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100 delay-100"
                  }`}
                >
                  <span
                    className="text-white/95 font-bold text-xs tracking-[0.18em] uppercase whitespace-nowrap drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {industry.title}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col justify-end pointer-events-none">
                  <div
                    className={`flex items-center gap-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "md:justify-start" : "md:justify-center"
                    }`}
                  >
                    {/* Icon Box */}
                    <div
                      className={`flex items-center justify-center rounded-xl sm:rounded-2xl border border-white/25 transition-all duration-500 shrink-0 ${
                        isActive
                          ? "w-10 h-10 sm:w-14 sm:h-14 bg-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
                          : "w-8 h-8 sm:w-11 sm:h-11 bg-white/15"
                      }`}
                    >
                      <div className="text-white">{industry.icon}</div>
                    </div>

                    {/* Active Title (and mobile inactive title) */}
                    <h3
                      className={`font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)] whitespace-nowrap transition-all duration-400 ${
                        isActive
                          ? "text-lg sm:text-2xl md:text-3xl opacity-100 translate-x-0"
                          : "text-sm sm:text-base md:hidden opacity-90"
                      }`}
                    >
                      {industry.title}
                    </h3>
                  </div>

                  {/* Description — smoothly fades & slides in only when active */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100 mt-3 sm:mt-4"
                        : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-slate-100 text-[11px] sm:text-sm md:text-base max-w-md leading-relaxed border-l-2 border-blue-400/80 pl-3 sm:pl-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                        {industry.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
