import { motion } from "framer-motion";

const ENTRIES = [
  {
    title: "The Art of Negative Space in Digital Design",
    readTime: "5 min read",
    date: "Mar 12, 2026",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&q=80",
  },
  {
    title: "Why Motion Design is the Future of UX",
    readTime: "8 min read",
    date: "Feb 28, 2026",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=120&q=80",
  },
  {
    title: "Building Systems That Scale: A Developer's Perspective",
    readTime: "6 min read",
    date: "Feb 10, 2026",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=120&q=80",
  },
  {
    title: "On Creativity, Constraints, and Finding Your Voice",
    readTime: "4 min read",
    date: "Jan 22, 2026",
    img: "https://images.unsplash.com/photo-1542435503-ec7b0f37b96a?w=120&q=80",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
};

export default function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div {...fadeUp} className="flex items-end justify-between mb-10 md:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-body font-light text-text-primary mb-3">
              Recent{" "}
              <em className="font-display" style={{ fontStyle: "italic" }}>
                thoughts
              </em>
            </h2>
            <p className="text-sm text-muted max-w-xs">
              Reflections on design, development, and the spaces in between.
            </p>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors duration-200 group">
            <span>View all</span>
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
          </button>
        </motion.div>

        {/* Journal entries */}
        <div className="flex flex-col gap-3">
          {ENTRIES.map((entry, i) => (
            <motion.article
              key={entry.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="group flex items-center gap-6 p-4 rounded-[40px] sm:rounded-full bg-surface/30 hover:bg-surface border border-stroke cursor-pointer transition-all duration-300"
            >
              {/* Image */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full overflow-hidden">
                <img
                  src={entry.img}
                  alt={entry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Title */}
              <p className="flex-1 text-sm md:text-base text-text-primary/80 group-hover:text-text-primary transition-colors duration-200 line-clamp-1">
                {entry.title}
              </p>

              {/* Meta */}
              <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
                <span className="text-xs text-muted">{entry.readTime}</span>
                <span className="text-xs text-muted">{entry.date}</span>
              </div>

              {/* Arrow */}
              <span className="flex-shrink-0 text-muted group-hover:text-text-primary transition-colors duration-200 text-sm">
                ↗
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
