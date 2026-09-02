"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ShieldCheck, Gauge, Factory } from "lucide-react";
import Button from "@/components/ui/button";

const FRAME_COUNT = 300;

function drawImageCenter(img, ctx, canvasWidth, canvasHeight) {
  const scale = Math.max(canvasWidth / img.width, canvasHeight / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  const x = canvasWidth / 2 - w / 2;
  const y = canvasHeight / 2 - h / 2;
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, x, y, w, h);
}

export default function Hero() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    // Set fixed high-res internal dimensions for crisp rendering
    canvas.width = 1920;
    canvas.height = 1080;

    const images = [];
    let loadedImages = 0;

    // Preload images
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new window.Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/hero-frames/ezgif-frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loadedImages++;
        // Draw the first frame immediately when it loads
        if (loadedImages === 1 || i === 1) {
          drawImageCenter(img, ctx, canvas.width, canvas.height);
        }
      };
      images.push(img);
    }

    // Subscribe to frame scroll
    const unsubscribe = frameIndex.on("change", (latest) => {
      const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(latest) - 1));
      const img = images[index];
      if (img && img.complete) {
        drawImageCenter(img, ctx, canvas.width, canvas.height);
      }
    });

    return () => unsubscribe();
  }, [frameIndex]);

  // --- Text Animations mapped to scrollYProgress (0 to 1) ---
  // We specify full input/output bounds to explicitly prevent overlaps.

  // Segment 1: The Intro
  const text1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.20, 1], [1, 1, 0, 0]);
  const text1Y = useTransform(scrollYProgress,       [0, 0.20, 1],       [0, -100, -100]);

  // Segment 2: Precision Engineering
  const text2Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25, 0.40, 0.45, 1], [0, 0, 1, 1, 0, 0]);
  const text2Y = useTransform(scrollYProgress,       [0, 0.15, 0.25, 0.40, 0.45, 1], [100, 100, 0, 0, -100, -100]);

  // Segment 3: Reliable Performance
  const text3Opacity = useTransform(scrollYProgress, [0, 0.40, 0.50, 0.65, 0.70, 1], [0, 0, 1, 1, 0, 0]);
  const text3Y = useTransform(scrollYProgress,       [0, 0.40, 0.50, 0.65, 0.70, 1], [100, 100, 0, 0, -100, -100]);

  // Segment 4: Industrial Manufacturing & CTA
  const text4Opacity = useTransform(scrollYProgress, [0, 0.65, 0.75, 1], [0, 0, 1, 1]);
  const text4Y = useTransform(scrollYProgress,       [0, 0.65, 0.75, 1], [100, 100, 0, 0]);

  return (
    <section ref={containerRef} className="relative h-[800vh] bg-neutral-950">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-neutral-950">
        
        {/* Canvas Frame Sequence */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 h-full w-full object-cover opacity-80" 
        />
        
        {/* Overlay gradient to ensure text readability */}
        <div className="pointer-events-none absolute inset-0 bg-black/50" />
        
        {/* Animated Text Layers Container */}
        <div className="relative flex h-full w-full items-center justify-center px-4 text-center text-white">
          
          {/* Main Heading Text */}
          <motion.div 
            style={{ opacity: text1Opacity, y: text1Y }} 
            className="absolute flex max-w-4xl flex-col items-center pointer-events-none"
          >
            <p className="mb-5 flex items-center justify-center gap-2 font-mono text-xs md:text-sm font-medium uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-6 md:w-10 bg-accent" />
              Engineered for Industrial Performance
              <span className="h-px w-6 md:w-10 bg-accent" />
            </p>
            <h1 className="text-balance font-heading text-4xl font-bold leading-[1.1] sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              Precision Power Press Machines. Built for Production.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              Scroll down to discover the mechanics behind our high-performance machines.
            </p>
          </motion.div>

          {/* Trust Point 1 */}
          <motion.div 
            style={{ opacity: text2Opacity, y: text2Y }} 
            className="absolute flex flex-col items-center max-w-2xl pointer-events-none"
          >
           <Gauge strokeWidth={1.5} className="mx-auto mb-6 size-16 md:size-20 text-accent opacity-90" />
           <h2 className="text-4xl font-bold md:text-5xl lg:text-[3.5rem] text-white tracking-tight">Precision Engineering</h2>
           <p className="mt-4 md:mt-6 text-lg sm:text-xl text-white/80 max-w-lg leading-relaxed">
             Uncompromised accuracy in every stroke. Designed to deliver consistent components even under heavy load.
           </p>
          </motion.div>
          
          {/* Trust Point 2 */}
          <motion.div 
            style={{ opacity: text3Opacity, y: text3Y }} 
            className="absolute flex flex-col items-center max-w-2xl pointer-events-none"
          >
           <ShieldCheck strokeWidth={1.5} className="mx-auto mb-6 size-16 md:size-20 text-accent opacity-90" />
           <h2 className="text-4xl font-bold md:text-5xl lg:text-[3.5rem] text-white tracking-tight">Reliable Performance</h2>
           <p className="mt-4 md:mt-6 text-lg sm:text-xl text-white/80 max-w-lg leading-relaxed">
             Engineered to run seamlessly around the clock with reduced maintenance and downtime.
           </p>
          </motion.div>

          {/* Outro */}
          <motion.div 
            style={{ opacity: text4Opacity, y: text4Y }} 
            className="absolute flex flex-col items-center max-w-3xl pointer-events-auto"
          >
           <Factory strokeWidth={1.5} className="mx-auto mb-6 size-16 md:size-20 text-accent opacity-90" />
           <h2 className="text-4xl font-bold md:text-5xl lg:text-[3.5rem] text-white tracking-tight">Industrial Manufacturing</h2>
           <p className="mt-4 md:mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white/80">
             High-performance pneumatic power press machines configured around your specific component and output requirements.
           </p>
           <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row justify-center w-full shadow-[0_0_80px_-15px_rgba(255,160,0,0.15)]">
             <Button href="/products" variant="primary" icon={ArrowRight} className="w-full sm:w-auto h-12 px-8 text-base shadow-lg shadow-accent/20">
               Explore Machines
             </Button>
             <Button href="/contact" variant="secondary" className="w-full sm:w-auto h-12 px-8 text-base bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white hover:border-white/40">
               Get a Quote
             </Button>
           </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
