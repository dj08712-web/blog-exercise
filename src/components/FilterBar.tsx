import Link from "next/link";

type FilterBarProps = {
  categories: string[];
  tags: string[];
  months: { year: string; month: string; count: number }[];
  activeCategory?: string;
  activeTag?: string;
  activeMonth?: string;
};

export default function FilterBar({
  categories,
  tags,
  months,
  activeCategory,
  activeTag,
  activeMonth,
}: FilterBarProps) {
  return (
    <aside className="space-y-6 rounded-2xl border border-ink-200/80 bg-white/70 p-5">
      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-700/70">
          Category
        </h2>
        <div className="flex flex-wrap gap-2">
          <FilterChip href="/blog/" active={!activeCategory && !activeTag && !activeMonth}>
            전체
          </FilterChip>
          {categories.map((category) => (
            <FilterChip
              key={category}
              href={`/blog/?category=${encodeURIComponent(category)}`}
              active={activeCategory === category}
            >
              {category}
            </FilterChip>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-700/70">
          Tags
        </h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <FilterChip
              key={tag}
              href={`/blog/?tag=${encodeURIComponent(tag)}`}
              active={activeTag === tag}
            >
              #{tag}
            </FilterChip>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-700/70">
          Monthly
        </h2>
        <div className="flex flex-wrap gap-2">
          {months.map(({ year, month, count }) => {
            const value = `${year}/${month}`;
            return (
              <FilterChip
                key={value}
                href={`/blog/?month=${encodeURIComponent(value)}`}
                active={activeMonth === value}
              >
                {year}.{month} ({count})
              </FilterChip>
            );
          })}
        </div>
      </section>
    </aside>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-3 py-1 text-sm transition ${
        active
          ? "bg-ink-900 text-white"
          : "bg-ink-100 text-ink-700 hover:bg-accent-soft hover:text-accent"
      }`}
    >
      {children}
    </Link>
  );
}
