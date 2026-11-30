# Website design direction

## Audience and purpose

SleepGuardian is a Windows bedtime commitment device for people who stay up
later than they intend. The primary action is downloading the Windows
installer. The site should make the enforcement model easy to understand before
someone commits their PC to a schedule.

## Voice

Calm, direct, technically honest. Show what the app does and where its limits
are. Do not invent testimonials, usage numbers, guarantees, or security claims.

## Visual system

- Use Manrope for site text and JetBrains Mono only for countdowns and numeric
  product details.
- Keep the SleepGuardian midnight navy, silver, moonlight, and amber palette
  from the app. Maintain the site theme switch and keep product recreations
  faithful to the Windows interface.
- Use the existing Tailwind spacing scale and rounded panel styles. Favor
  editorial layouts and layered product previews over rows of equal cards.
- Keep movement restrained, use the existing soft easing, and honor
  `prefers-reduced-motion`.
- Preserve visible focus rings, semantic headings, readable contrast, and a
  usable 390px layout.

## Product proof

Use the real dashboard, countdown, confirmation, and lock screen recreations.
The schedule, streak, and history shown in mockups are illustrative. Keep the
local storage, offline operation, Windows service, and restart behavior claims
aligned with `DISCOVERY.md` and the app source.
