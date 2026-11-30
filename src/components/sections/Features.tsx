import { SectionHeading } from '@/components/ui/Primitives';
import { features } from '@/content/landing';
import { sectionIds } from '@/config/site';

export function Features() {
  return (
    <section
      id={sectionIds.features}
      aria-labelledby="features-heading"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="sg-shell">
        <SectionHeading
          id="features-heading"
          eyebrow={features.eyebrow}
          title={features.heading}
          lede={features.lede}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-12">
          {features.items.map((feature, index) => {
            const Icon = feature.icon;
            const layout =
              index === 0
                ? 'sm:col-span-8 sm:row-span-2'
                : index === 1 || index === 2
                  ? 'sm:col-span-4'
                  : 'sm:col-span-6';
            return (
              <li
                key={feature.title}
                className={`sg-glass group rounded-[var(--radius-card)] p-6 transition-colors duration-300 hover:border-sg-hairline-strong hover:bg-sg-surface-2 sm:p-7 ${layout} ${index === 0 ? 'flex flex-col justify-between sm:p-8' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sg-hairline bg-sg-surface-2 text-sg-accent transition-colors group-hover:border-sg-accent/40 ${index === 0 ? 'h-14 w-14' : ''}`}
                >
                  <Icon size={index === 0 ? 24 : 20} strokeWidth={1.75} />
                </span>
                <h3
                  className={`mt-5 font-semibold text-sg-platinum ${index === 0 ? 'text-2xl' : 'text-base'}`}
                >
                  {feature.title}
                </h3>
                <p className="mt-2.5 max-w-prose text-base leading-relaxed text-sg-silver-soft">
                  {feature.body}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
