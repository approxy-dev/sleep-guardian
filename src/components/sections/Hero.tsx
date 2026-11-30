import { DownloadButton, ActionLink } from '@/components/ui/Button';
import { DashboardMock } from '@/components/mockups/DashboardMock';
import { hero } from '@/content/landing';
import { sectionHref, sectionIds, siteConfig } from '@/config/site';

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-10 sm:pt-16 lg:pb-28 lg:pt-20">
      <div className="sg-shell">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-sg-hairline bg-sg-surface-1 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sg-accent">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sg-amber" />
              {hero.eyebrow}
            </p>

            <h1 className="max-w-[12ch] text-5xl font-semibold leading-none tracking-tight text-sg-platinum sm:text-6xl">
              {hero.headline[0]}
              <br />
              <span className="text-sg-moon">{hero.headline[1]}</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-sg-silver-soft">{hero.lede}</p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <DownloadButton size="lg" fallbackHref={sectionHref(sectionIds.download)} />
              <ActionLink href={sectionHref(sectionIds.how)} variant="secondary" size="lg">
                {hero.secondaryCta}
              </ActionLink>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-sg-silver-soft">
              {siteConfig.supportedOS ? <span>{siteConfig.supportedOS}</span> : null}
              <span>Works offline</span>
              <span>Data stays on this PC</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl lg:mt-8">
            {/* Amber halo behind the app preview, derived from the app's accent. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] opacity-50 blur-3xl"
              style={{
                background:
                  'radial-gradient(60% 55% at 50% 45%, rgb(255 183 77 / 22%), transparent 70%)',
              }}
            />
            <div
              aria-labelledby="hero-preview-label"
              className="relative overflow-hidden rounded-3xl border border-sg-hairline bg-sg-night p-3 shadow-2xl shadow-sg-night/30 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-3 px-1 text-xs">
                <p id="hero-preview-label" className="font-semibold text-sg-ink-panel">
                  SleepGuardian dashboard
                </p>
                <span className="rounded-md bg-sg-surface-2 px-2 py-1 text-sg-ink-panel">
                  App preview
                </span>
              </div>
              <DashboardMock />
            </div>
            <div className="mt-3 grid gap-3 rounded-2xl border border-sg-hairline bg-sg-surface-1 px-5 py-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sg-amber">
                  Next curfew
                </p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-sg-ink-panel">
                  10:00 PM <span className="text-sg-ink-panel/70">to</span> 5:00 AM
                </p>
              </div>
              <p className="max-w-prose text-sm text-sg-ink-panel/70">
                Set once. Your curfew holds through the night.
              </p>
            </div>
            <p className="mt-4 text-right text-xs text-sg-silver-soft">
              Illustrative app interface
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
