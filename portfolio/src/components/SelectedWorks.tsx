import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "Automotive Motion",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
    bg: "from-slate-800 to-slate-900",
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
  },
  {
    title: "Urban Architecture",
    span: "md:col-span-5",
    aspect: "aspect-[4/3]",
    bg: "from-zinc-800 to-zinc-900",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
  },
  {
    title: "Human Perspective",
    span: "md:col-span-5",
    aspect: "aspect-[4/3]",
    bg: "from-neutral-800 to-neutral-900",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
  },
  {
    title: "Brand Identity",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
    bg: "from-gray-800 to-gray-900",
    img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

export default function SelectedWorks() {
  return (
    <section className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div {...fadeUp} className="flex items-end justify-between mb-10 md:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Selected Work
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-body font-light text-text-primary mb-3">
              Featured{" "}
              <em className="font-display italic not-italic" style={{ fontStyle: "italic" }}>
                projects
              </em>
            </h2>
            <p className="text-sm text-muted max-w-xs">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors duration-200 group">
            <span>View all work</span>
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
          </button>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              className={`${p.span} group relative ${p.aspect} rounded-3xl overflow-hidden cursor-pointer bg-gradient-to-br ${p.bg}`}
            >
              {/* Background image */}
              <img
                src={p.img}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Halftone overlay */}
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-lg flex items-center justify-center">
                <div className="relative px-5 py-2.5 rounded-full bg-white/90">
                  <span
                    className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 accent-gradient-border"
                    style={{
                      padding: "2px",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />
                  <span className="text-sm text-gray-900 font-medium relative z-10">
                    View —{" "}
                    <em className="font-display italic">{p.title}</em>
                  </span>
                </div>
              </div>

              {/* Title label */}
              <div className="absolute bottom-4 left-4">
                <p className="text-xs text-text-primary/60 uppercase tracking-[0.15em]">
                  {p.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
