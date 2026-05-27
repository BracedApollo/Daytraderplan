import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { img: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=600&q=80", label: "Motion Study 01" },
  { img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", label: "Color Theory" },
  { img: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=600&q=80", label: "Typography" },
  { img: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&q=80", label: "Abstract Forms" },
  { img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80", label: "Light & Shadow" },
  { img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80", label: "Landscapes" },
];

const col1 = ITEMS.slice(0, 3);
const col2 = ITEMS.slice(3, 6);

export default function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: contentRef.current,
          pinSpacing: false,
        });
      }

      if (col1Ref.current) {
        gsap.to(col1Ref.current, {
          y: -120,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (col2Ref.current) {
        gsap.to(col2Ref.current, {
          y: 120,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[300vh] bg-bg">
      {/* Pinned center content */}
      <div
        ref={contentRef}
        className="relative z-10 h-screen flex items-center justify-center pointer-events-none"
      >
        <div className="text-center px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Explorations</span>
            <div className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-body font-light text-text-primary mb-4">
            Visual{" "}
            <em className="font-display" style={{ fontStyle: "italic" }}>
              playground
            </em>
          </h2>
          <p className="text-sm text-muted max-w-xs mx-auto mb-6">
            Experimental work, side projects, and visual explorations.
          </p>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center gap-2 text-sm text-text-primary border border-stroke rounded-full px-5 py-2.5 hover:bg-surface transition-colors duration-200"
          >
            View Dribbble ↗
          </a>
        </div>
      </div>

      {/* Parallax columns */}
      <div className="absolute inset-0 z-20 flex items-start justify-center pt-[15vh] pointer-events-none">
        <div className="w-full max-w-[1400px] px-6 grid grid-cols-2 gap-12 md:gap-40">
          {/* Column 1 */}
          <div ref={col1Ref} className="flex flex-col gap-8 pointer-events-auto">
            {col1.map((item, i) => (
              <div
                key={i}
                className="aspect-square max-w-[320px] rounded-2xl overflow-hidden cursor-pointer group relative"
                style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}
                onClick={() => setLightbox(item.img)}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/30 transition-colors duration-300 flex items-end p-4">
                  <span className="text-xs text-text-primary/0 group-hover:text-text-primary/80 transition-colors duration-300 uppercase tracking-[0.15em]">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Column 2 */}
          <div ref={col2Ref} className="flex flex-col gap-8 mt-32 items-end pointer-events-auto">
            {col2.map((item, i) => (
              <div
                key={i}
                className="aspect-square max-w-[320px] w-full rounded-2xl overflow-hidden cursor-pointer group relative"
                style={{ transform: `rotate(${i % 2 === 0 ? 1.5 : -1.5}deg)` }}
                onClick={() => setLightbox(item.img)}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/30 transition-colors duration-300 flex items-end p-4">
                  <span className="text-xs text-text-primary/0 group-hover:text-text-primary/80 transition-colors duration-300 uppercase tracking-[0.15em]">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[9998] bg-black/90 flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              alt="Lightbox"
              className="max-w-full max-h-full object-contain rounded-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
