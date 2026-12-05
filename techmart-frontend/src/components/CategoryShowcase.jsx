import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import categories from "../data/categories.json";

export default function CategoryShowcase() {
  return (
    <section className="container-shell py-20">

      <SectionHeading
        eyebrow="Browse Categories"
        title="Find Your Perfect Device"
      />

      <div className="grid sm:grid-cols-2 gap-8 mt-10">

        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop/${cat.slug}`}
            className="group relative overflow-hidden rounded-3xl
            border border-border
            bg-surface
            shadow-card
            hover:shadow-glow
            transition-all duration-500 h-72"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            {/* Emerald-Obsidian Overlay */}

            <div className="absolute inset-0 bg-gradient-to-t
            from-[#060807]/95
            via-[#0E2318]/55
            to-transparent"></div>

            {/* Gold + Emerald Highlight Glow */}

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,.22),transparent_55%)]"></div>

            {/* Content */}

            <div className="relative h-full flex items-end justify-between p-7">

              <div>
                <h3 className="text-3xl font-bold text-ink">
                  {cat.name}
                </h3>

                <p className="mt-2 text-ink-muted">
                  {cat.tagline}
                </p>
              </div>

              <div
                className="
                flex h-12 w-12 items-center justify-center
                rounded-full
                bg-[#0F1B15]
                border border-gold/45
                text-gold-light
                shadow-lg
                group-hover:bg-accent
                group-hover:border-accent
                group-hover:text-white
                group-hover:rotate-45
                group-hover:scale-110
                transition-all duration-300"
              >
                <ArrowUpRight size={22} />
              </div>

            </div>

          </Link>
        ))}

      </div>

    </section>
  );
}

export function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between flex-wrap gap-4">

      <div>

        {eyebrow && (
          <span
            className="
            inline-block
            rounded-full
            bg-surface
            border border-gold/35
            px-4 py-2
            text-sm
            font-semibold
            tracking-wider
            uppercase
            text-gold-light"
          >
            {eyebrow}
          </span>
        )}

        <h2 className="mt-4 text-4xl font-bold text-ink">
          {title}
        </h2>

      </div>

      {action}

    </div>
  );
}