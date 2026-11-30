/**
 * All landing-page copy.
 *
 * Non-developers can edit this file without touching a single component.
 * Every claim here is traceable to the app repository — see the
 * "claim -> source" table in DISCOVERY.md.
 */

import type { LucideIcon } from 'lucide-react';
import {
  AlarmClock,
  BellRing,
  CalendarDays,
  Fingerprint,
  Flame,
  KeyRound,
  Lock,
  Power,
  Quote,
  ShieldCheck,
} from 'lucide-react';

export interface Step {
  readonly number: string;
  readonly title: string;
  readonly body: string;
  /** Which faithful interface recreation illustrates the step. */
  readonly visual: 'confirm' | 'power' | 'lock' | 'wake';
}

export const hero = {
  eyebrow: 'A Windows bedtime commitment device',
  headline: ['Set a curfew.', 'Your PC holds the line.'],
  lede: 'SleepGuardian shuts your Windows PC down at curfew and keeps it locked until morning, even after a restart.',
  primaryCta: 'Download for Windows',
  secondaryCta: 'See how it works',
  /** The countdown in the hero lock-overlay recreation. */
  countdown: { unlockLabel: 'Unlocks at', time: '05:00', until: 'until morning' },
} as const;

export const problem = {
  eyebrow: 'The problem',
  heading: 'You have set a bedtime before. You have meant it before.',
  paragraphs: [
    'Somewhere around midnight, "just one more thing" wins anyway. The alarm never fires because you set it for tomorrow. The reminder app gets swiped away in four seconds, and you go back to work feeling clever.',
    'The gap is rarely knowledge. It is that the version of you setting the rule and the version of you breaking it at 1 a.m. are not the same person. SleepGuardian is built for that gap. You decide once, while you are thinking clearly, and the machine holds the line later, when you are not.',
  ],
} as const;

export const howItWorks: {
  readonly eyebrow: string;
  readonly heading: string;
  readonly lede: string;
  readonly steps: readonly Step[];
} = {
  eyebrow: 'How it works',
  heading: 'How SleepGuardian enforces your PC curfew',
  lede: 'Set your curfew once. SleepGuardian keeps it in place while you are away from the screen.',
  steps: [
    {
      number: '01',
      title: 'Set your curfew',
      body: 'Pick a bedtime and a 7 or 8 hour window. Before anything is saved, a confirmation shows the start time, the derived wake time, and the length you chose — in both 12- and 24-hour form, with a moon or sun icon so an AM/PM slip is obvious while you can still fix it.',
      visual: 'confirm',
    },
    {
      number: '02',
      title: 'It shuts down',
      body: 'At curfew, your PC shuts down. Save your work beforehand so nothing important is left open.',
      visual: 'power',
    },
    {
      number: '03',
      title: 'It stays down',
      body: 'If you turn the PC back on during curfew, SleepGuardian keeps it locked until your scheduled wake time.',
      visual: 'lock',
    },
    {
      number: '04',
      title: 'Wake on schedule',
      body: 'At your unlock time the lock lifts itself and the desktop comes back. That night is written to your history and your streak moves on.',
      visual: 'wake',
    },
  ],
};

export interface Feature {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly body: string;
}

export const features: {
  readonly eyebrow: string;
  readonly heading: string;
  readonly lede: string;
  readonly items: readonly Feature[];
} = {
  eyebrow: 'Features',
  heading: 'Everything that makes the rule stick',
  lede: 'Each one exists because a softer version of it already failed at 1 a.m.',
  items: [
    {
      icon: Power,
      title: 'Real shutdowns, not reminders',
      body: 'At curfew the machine actually powers off. There is no snooze button to hunt for, because there is nothing left running.',
    },
    {
      icon: CalendarDays,
      title: 'Confirm before you commit',
      body: 'Every schedule shows its full picture before saving: 12-hour and 24-hour time, a moon or sun icon, and the resulting wake time. Mistakes are caught while you can still correct them.',
    },
    {
      icon: AlarmClock,
      title: 'Earned weekly grace hour',
      body: 'A limited extra hour becomes available as you build a streak. It is a small, earned exception — not a standing exemption.',
    },
    {
      icon: BellRing,
      title: 'Advance warnings',
      body: 'SleepGuardian gives you advance notice before curfew, then a final on-screen countdown so you can save your work.',
    },
    {
      icon: CalendarDays,
      title: 'Schedules that fit a week',
      body: 'Every night, weekdays, weekends, a custom pick of days, or a single date for the one night you need the discipline.',
    },
    {
      icon: Flame,
      title: 'Streak tracking',
      body: 'Choose a streak goal and follow your progress with a calendar and nightly history.',
    },
    {
      icon: KeyRound,
      title: 'Optional password',
      body: 'Add a password for extra protection when changing your schedule or using available exceptions.',
    },
    {
      icon: ShieldCheck,
      title: 'Resilient by design',
      body: 'Once you set a curfew, SleepGuardian keeps it active through the night without needing the dashboard open.',
    },
    {
      icon: Quote,
      title: 'Sleep quotes on the lock',
      body: 'The lock screen picks a different line from a bundled set of 25 on each appearance, so the screen you are stuck looking at has something to say.',
    },
    {
      icon: Lock,
      title: 'A stronger bedtime boundary',
      body: 'SleepGuardian is designed to make it harder to casually dismiss your curfew when you would rather keep going.',
    },
    {
      icon: Fingerprint,
      title: 'History you can read',
      body: 'One row per night with the curfew, the actual shutdown and unlock times, plus CSV and JSON export.',
    },
    {
      icon: ShieldCheck,
      title: 'Everything stays local',
      body: 'No account, no sync, no telemetry, no network calls. Your schedule and your history live in a local database on that machine only.',
    },
  ],
};

export const graceHour = {
  eyebrow: 'The weekly grace hour',
  heading: 'One extra hour a week, once you have earned it',
  lede: 'A rule with no escape hatch is a rule you disable. This is the deliberate, small hole in the wall — and it is gated.',
  rules: [
    {
      label: 'One hour, not a standing exemption',
      body: 'Spending the pass extends the relevant curfew by a single hour. It does not disable enforcement, and it does not carry over.',
    },
    {
      label: 'Once per calendar week',
      body: 'The week starts on Monday. One pass per week, and it does not accumulate.',
    },
    {
      label: 'Earned through your streak',
      body: 'Build your streak and SleepGuardian will show when the weekly hour is available.',
    },
    {
      label: 'A night you use it on is neutral',
      body: 'It neither advances nor breaks your streak. It is a pause, not a reward and not a penalty.',
    },
    {
      label: 'Password only if you set one',
      body: 'If an admin password exists, using the pass asks for it. If you never set one, there is nothing to authorise against, so no prompt appears.',
    },
    {
      label: 'Usable from the lock screen',
      body: 'When available, the pass can be used from SleepGuardian during the curfew period.',
    },
  ] as const,
  footnote:
    'The weekly pass adds one hour to a curfew. It does not turn off your schedule or create an ongoing exception.',
} as const;

export const expectations = {
  eyebrow: 'Honest expectations',
  heading: 'What this is, and what it is not',
  lede: 'It is better to read this before you install than after.',
  items: [
    {
      title: 'It is a commitment device, not a cage',
      body: 'You can always power the machine off by hand. No software can stop that, and pretending otherwise would make everything else on this page less believable.',
    },
    {
      title: 'Once a curfew is set, it does not switch off easily',
      body: 'That is the point of the product. It is built for the person who wanted the habit badly enough to install something, and who knows they will be tempted at midnight. If you are not ready to commit, do not set a schedule yet.',
    },
    {
      title: 'Built for consistent follow-through',
      body: 'SleepGuardian is designed to make casual workarounds harder, while keeping your schedule and choices clear.',
    },
    {
      title: 'No local software is impossible to override',
      body: 'SleepGuardian is a commitment device, not a security product. It makes casual changes harder, but cannot make a curfew impossible to override.',
    },
    {
      title: 'Uninstalling while a commitment is live is refused',
      body: 'An active commitment has to be cleared before you can uninstall. Review your schedule and make sure you are ready before setting a curfew.',
    },
    {
      title: 'There is an emergency pass, and it is the intended way out',
      body: 'The weekly hour is not a loophole to be hunted for. It is the designed escape valve, and it is the first thing to reach for on a night that genuinely went wrong.',
    },
  ],
  ctaLabel: 'Read the full security model',
  ctaHref: '/security',
} as const;

export interface AudienceCard {
  readonly title: string;
  readonly body: string;
}

export const audience: {
  readonly eyebrow: string;
  readonly heading: string;
  readonly lede: string;
  readonly cards: readonly AudienceCard[];
} = {
  eyebrow: 'Who it is for',
  heading: 'For anyone whose machine is the problem',
  lede: 'SleepGuardian is not a wellness tracker and not a journal. It is a mechanism.',
  cards: [
    {
      title: 'Students and night owls',
      body: 'You already know you should sleep. What is missing is something that outranks your judgement at midnight.',
    },
    {
      title: 'Remote workers and developers',
      body: 'The laptop is both the reason you are still up and the only thing on the desk that can make you stop.',
    },
    {
      title: 'Anyone keeping a sleep goal',
      body: 'You are tracking this for your health, and you would rather the computer held you to it than your intentions did.',
    },
  ],
};

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const faq: {
  readonly eyebrow: string;
  readonly heading: string;
  readonly items: readonly FaqItem[];
} = {
  eyebrow: 'Questions',
  heading: 'The things people ask first',
  items: [
    {
      question: 'Can I turn it off if I change my mind?',
      answer:
        'SleepGuardian is designed to make an active commitment harder to change on impulse. Review your schedule before confirming it, and use the in-app options if your plans change. The security page explains the product’s limits.',
    },
    {
      question: 'What if I genuinely need my PC during curfew?',
      answer:
        'A limited weekly grace hour may become available as you build a streak. It extends that night’s curfew by one hour without turning off your schedule.',
    },
    {
      question: 'Does it need a password?',
      answer:
        'No, it is optional. Set one and schedule changes, the grace hour and exit actions all require it. Leave it unset and none of those actions ask, which is the sensible choice if you are the only person using the machine.',
    },
    {
      question: 'What happens if I restart the PC or lose power?',
      answer:
        'Your schedule and your history are saved as they happen, and enforcement resumes on the next boot. If the machine comes back up inside the curfew window, it boots into the lock. If it goes down before curfew on your own, that is recorded as a compliant night rather than a broken one.',
    },
    {
      question: 'Which Windows versions are supported?',
      answer:
        'SleepGuardian supports Windows 10 or later, 64-bit. Administrator rights are needed to install it.',
    },
    {
      question: 'Does it collect my data, or need the internet?',
      answer:
        'Neither. SleepGuardian makes no network calls at all, has no telemetry, no account and no sync. Your schedule, history and settings live in a local database on that machine only, and uninstalling keeps that data.',
    },
    {
      question: 'How do I uninstall it?',
      answer:
        'Uninstalling is blocked while a commitment is active. Follow the in-app options to clear it before uninstalling.',
    },
  ],
};

export const download = {
  eyebrow: 'Get SleepGuardian',
  heading: 'Ready to actually keep your bedtime?',
  lede: 'One installer gets you set up in a few steps, then SleepGuardian stays out of the way.',
  steps: [
    {
      title: 'Run the installer',
      body: 'Download the Windows installer and follow the prompts. Administrator rights are needed to complete setup.',
    },
    {
      title: 'Set your first curfew',
      body: 'Choose your bedtime and sleep window, then review the schedule before confirming.',
    },
    {
      title: 'Close the dashboard',
      body: 'Once your schedule is set, SleepGuardian keeps your curfew active in the background.',
    },
  ],
  /**
   * Shown in the final CTA. Honest note about unsigned builds; the wording
   * assumes there is no code-signing certificate, so revisit it if the
   * installer is ever signed.
   */
  unsignedNotice:
    'SleepGuardian is not code-signed, so Windows SmartScreen may show a warning the first time you run the installer. Select "More info", then "Run anyway", to continue.',
} as const;

export const contact = {
  eyebrow: 'Contact',
  heading: 'Questions or feedback?',
  lede: 'Need a hand with SleepGuardian? Send a note and tell us what you expected and what happened.',
  emailLabel: 'Email Approxy',
  ctaLabel: 'approxy-dev@gmail.com',
  promise: [
    'No support ticket queue, no account, no chatbot.',
    'If something does not match what this page says, that is a bug and we want to hear about it.',
  ],
} as const;
