import { useEffect, useRef } from "react";
import gsap from "gsap";
import HeroVideo from "./HeroVideo";

const MARQUEE_TEXT = "BUILDING THE FUTURE • ";
const SOCIAL_LINKS = [
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "GitHub", href: "#" },
];

export default function Footer() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer className="bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden relative">
      {/* Background video (flipped) */}
      <div className="absolute inset-0 overflow-hidden">
        <HeroVideo flip />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10">
        {/* Marquee */}
        <div className="overflow-hidden mb-16 md:mb-20 py-4">
          <div
            ref={marqueeRef}
            className="flex whitespace-nowrap"
            style={{ width: "200%" }}
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/10 tracking-tight pr-8"
              >
                {MARQUEE_TEXT}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="text-center mb-16">
            <p className="text-xs text-muted uppercase tracking-[0.3em] mb-6">
              Let's work together
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary mb-10 leading-tight">
              Got a project in mind?
            </h2>

            <a
              href="mailto:hello@michaelsmith.com"
              className="relative group inline-flex items-center gap-3 rounded-full border border-stroke px-8 py-4 text-sm text-text-primary hover:border-transparent transition-colors duration-300"
            >
              <span
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                  padding: "1px",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              <span className="relative z-10">hello@michaelsmith.com ↗</span>
            </a>
          </div>

          {/* Footer bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-stroke/50">
            {/* Social links */}
            <div className="flex items-center gap-6">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs text-muted hover:text-text-primary transition-colors duration-200 uppercase tracking-[0.1em]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Availability indicator */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-xs text-muted">Available for projects</span>
            </div>

            <p className="text-xs text-muted">© 2026 Michael Smith</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
