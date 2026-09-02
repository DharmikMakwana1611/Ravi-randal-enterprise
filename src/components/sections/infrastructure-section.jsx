"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

const facilities = [
  {
    id: "machine-shop",
    number: "01",
    tag: "Machining & Milling",
    title: "Machine Shop Floor",
    subtitle: "Heavy CNC Machining & Precision Component Fabrication",
    description:
      "Equipped with heavy-duty CNC turning centers, vertical machining centers (VMC), and precision boring machinery to fabricate critical power press components with micro-level accuracy.",
    image: "/images/infrastructure/machine-shop.png",
    stats: [
      { label: "Machining Precision", value: "±0.005 mm" },
      { label: "Machining Capacity", value: "Up to 50 Tons" },
      { label: "Equipment Fleet", value: "CNC & VMC Line" },
    ],
    features: [
      "Heavy frame machining & stress relieving",
      "Precision crankshaft & gear turning",
      "Ultra-fine surface grinding & polishing",
    ],
  },
  {
    id: "assembly-area",
    number: "02",
    tag: "Sub-System Assembly",
    title: "Assembly & Integration",
    subtitle: "Mechanical Alignment & Sub-System Integration",
    description:
      "Structured assembly bays where pneumatic clutches, flywheel assemblies, bolster plates, and electrical controls are systematically integrated by senior engineers.",
    image: "/images/infrastructure/assembly-area.png",
    stats: [
      { label: "Assembly Bays", value: "6 Line Stations" },
      { label: "Integration", value: "Pneumatic & Electric" },
      { label: "Safety Standard", value: "ISO & CE Compliant" },
    ],
    features: [
      "Pneumatic clutch-brake unit integration",
      "Crankshaft & connecting rod precise alignment",
      "Automatic lubrication system installation",
    ],
  },
  {
    id: "testing-area",
    number: "03",
    tag: "Tonnage & Stroke Test",
    title: "Rigorous Testing Zone",
    subtitle: "Continuous Dry-Run & Full-Load Calibration",
    description:
      "Every manufactured press undergoes extensive multi-hour testing protocols including full-stroke endurance runs, load cell calibration, and thermal diagnostic checks before dispatch.",
    image: "/images/infrastructure/testing-area.png",
    stats: [
      { label: "Test Duration", value: "24–48 Hours" },
      { label: "Load Calibration", value: "100% Full Tonnage" },
      { label: "Verification", value: "Zero-Defect Standard" },
    ],
    features: [
      "Hydraulic & pneumatic load cell validation",
      "Stroke-per-minute (SPM) rate verification",
      "Vibration and noise level analysis",
    ],
  },
  {
    id: "quality-inspection",
    number: "04",
    tag: "Metrology & Clearance",
    title: "Quality Metrology Lab",
    subtitle: "Precision Measurement & CMM Clearance",
    description:
      "Dedicated metrology zone with laser alignment, dial indicator testing, and bed parallelism checks to guarantee long-term operational repeatability.",
    image: "/images/infrastructure/quality-inspection.png",
    stats: [
      { label: "QC Checkpoints", value: "45+ Parameters" },
      { label: "Parallelism Tolerance", value: "< 0.02 mm" },
      { label: "Clearance", value: "ISO 9001 Certified" },
    ],
    features: [
      "Ram-to-bed parallelism alignment inspection",
      "Pneumatic pressure drop & seal leakage checks",
      "Full electrical panel dielectric insulation test",
    ],
  },
  {
    id: "engineering-team",
    number: "05",
    tag: "CAD / FEA Engineering",
    title: "Engineering & R&D",
    subtitle: "3D FEA Simulation & Custom Machine Design",
    description:
      "Our mechanical design team uses finite element analysis (FEA) to engineer rigid machine frames, custom stroke lengths, and specialized die cushions tailored to client specifications.",
    image: "/images/infrastructure/engineering-team.png",
    stats: [
      { label: "FEA Simulation", value: "100% Frame Analysis" },
      { label: "Design Suite", value: "3D CAD / CAM" },
      { label: "Customization", value: "Tailored Tooling" },
    ],
    features: [
      "FEA structural stress distribution modeling",
      "Custom die cushion & feeder automation design",
      "Direct client technical consultation & support",
    ],
  },
  {
    id: "factory",
    number: "06",
    tag: "Manufacturing Base",
    title: "Integrated Facility",
    subtitle: "Modern Infrastructure for Industrial Manufacturing",
    description:
      "A spacious facility equipped with high-capacity EOT overhead cranes, dedicated raw material staging areas, and streamlined logistics for global machine dispatch.",
    image: "/images/infrastructure/factory.png",
    stats: [
      { label: "Facility Area", value: "25,000+ sq. ft." },
      { label: "Overhead Cranes", value: "Up to 30 Ton" },
      { label: "Logistics", value: "Worldwide Dispatch" },
    ],
    features: [
      "Heavy material staging and raw plate cutting",
      "EOT overhead crane material handling",
      "Export-grade heavy machine packing",
    ],
  },
];

const AUTO_PLAY_INTERVAL = 4500; // 4.5 seconds per slide

export default function InfrastructureSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = Next (left to right), -1 = Prev
  const [progressKey, setProgressKey] = useState(0);

  const tabRefs = useRef([]);
  const tabContainerRef = useRef(null);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveTab((prev) => (prev + 1) % facilities.length);
    setProgressKey((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveTab((prev) => (prev - 1 + facilities.length) % facilities.length);
    setProgressKey((prev) => prev + 1);
  }, []);

  const handleSelectTab = (idx) => {
    setDirection(idx >= activeTab ? 1 : -1);
    setActiveTab(idx);
    setProgressKey((prev) => prev + 1);
  };

  // Continuous Auto Play Timer
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, AUTO_PLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [handleNext]);

  // Scroll active tab into view horizontally inside the tab container only
  useEffect(() => {
    const container = tabContainerRef.current;
    const activeBtn = tabRefs.current[activeTab];
    if (container && activeBtn) {
      const containerWidth = container.offsetWidth;
      const btnLeft = activeBtn.offsetLeft;
      const btnWidth = activeBtn.offsetWidth;
      const targetScrollLeft = btnLeft - containerWidth / 2 + btnWidth / 2;
      container.scrollTo({
        left: targetScrollLeft,
        behavior: "smooth",
      });
    }
  }, [activeTab]);

  const current = facilities[activeTab];

  return (
    <section className="bg-surface py-20 sm:py-28 overflow-hidden">
      <Container>
        {/* Header Block */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Infrastructure & Facility"
            title="Where Engineering Becomes Machinery"
            description="Inside our modern manufacturing facility — engineered components, precise assembly, and rigorous testing under one roof."
          />
          <div className="flex items-center gap-4 shrink-0">
            <Button href="/infrastructure" variant="secondary" className="shrink-0">
              Explore All Facilities
            </Button>
          </div>
        </div>

        {/* Tab Selection Bar with Smooth Horizontal Auto-scroll */}
        <div ref={tabContainerRef} className="mt-10 overflow-x-auto pb-2 scrollbar-none border-b border-border">
          <div className="flex min-w-max items-center gap-2">
            {facilities.map((fac, idx) => {
              const isActive = idx === activeTab;
              return (
                <button
                  key={fac.id}
                  ref={(el) => (tabRefs.current[idx] = el)}
                  onClick={() => handleSelectTab(idx)}
                  className={`group relative flex items-center gap-3 px-5 py-3 text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-primary text-white shadow-lg"
                      : "bg-background/80 text-muted hover:bg-background hover:text-primary"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] sm:text-xs tracking-wider transition-colors ${
                      isActive ? "text-accent font-bold" : "text-muted/70 group-hover:text-accent"
                    }`}
                  >
                    {fac.number}
                  </span>
                  <span className="whitespace-nowrap">{fac.title}</span>

                  {/* Active Indicator & Smooth Underline */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Stage with Continuous Motion Effects */}
        <Reveal className="mt-8">
          <div className="spec-frame relative overflow-hidden border border-border bg-primary shadow-2xl rounded-xl grid grid-cols-1 lg:grid-cols-12">
            {/* Auto Play Top Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-30 overflow-hidden">
              <motion.div
                key={`${activeTab}-${progressKey}`}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: AUTO_PLAY_INTERVAL / 1000, ease: "linear" }}
                className="h-full bg-accent"
              />
            </div>

            {/* Left / Main Visual Stage */}
            <div className="relative h-[340px] sm:h-[420px] lg:col-span-7 lg:h-[520px] w-full overflow-hidden bg-slate-950">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 60 }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-primary/30 lg:to-primary" />
                </motion.div>
              </AnimatePresence>

              {/* Tag Overlay Badge */}
              <div className="absolute top-6 left-6 flex items-center gap-2 rounded bg-primary/90 px-3.5 py-1.5 backdrop-blur-md border border-white/10 text-white shadow-md z-10">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                  FACILITY // {current.number}
                </span>
                <span className="text-xs text-white/70">| {current.tag}</span>
              </div>

              {/* Navigation Controls on Image */}
              <div className="absolute bottom-6 left-6 flex items-center gap-3 z-20">
                <button
                  onClick={handlePrev}
                  aria-label="Previous Facility"
                  className="flex h-10 w-10 items-center justify-center rounded border border-white/20 bg-primary/80 text-white backdrop-blur-md transition hover:bg-accent hover:border-accent hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next Facility"
                  className="flex h-10 w-10 items-center justify-center rounded border border-white/20 bg-primary/80 text-white backdrop-blur-md transition hover:bg-accent hover:border-accent hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <span className="ml-2 font-mono text-xs text-white/90 bg-black/40 px-3 py-1.5 rounded border border-white/10 backdrop-blur-md">
                  {activeTab + 1} / {facilities.length}
                </span>
              </div>
            </div>

            {/* Right Details Panel */}
            <div className="relative flex flex-col justify-between p-4 sm:p-6 lg:p-8 lg:col-span-5 lg:h-[520px] text-white bg-primary z-10 overflow-hidden min-h-[400px]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 40 }}
                  transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                      {current.tag}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl text-white tracking-tight">
                      {current.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-accent/90">
                      {current.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {current.description}
                    </p>

                    {/* Feature Bullets */}
                    <div className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
                      {current.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent font-bold">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Specifications Grid */}
                  <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-1.5 sm:gap-3 border-t border-white/10 pt-4 sm:pt-6">
                    {current.stats.map((stat, idx) => (
                      <div key={idx} className="rounded-lg bg-white/5 p-2 sm:p-3 border border-white/5 backdrop-blur-sm min-w-0 flex flex-col justify-between overflow-hidden">
                        <p className="font-mono text-[9px] sm:text-[10px] uppercase text-slate-400 truncate leading-tight">
                          {stat.label}
                        </p>
                        <p className="mt-1 font-semibold text-[11px] sm:text-xs md:text-sm text-white leading-tight break-words min-w-0">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
