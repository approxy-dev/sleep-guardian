/**
 * Legal and security page copy.
 *
 * Everything here is derived from the app repository, not from a generic
 * template. The privacy page in particular describes only data the app really
 * stores and only behaviour verified in the source. See DISCOVERY.md for the
 * claim -> source mapping.
 */

export interface LegalBlock {
  readonly heading: string;
  readonly paragraphs?: readonly string[];
  readonly bullets?: readonly string[];
  readonly note?: string;
}

export interface LegalPage {
  readonly title: string;
  readonly description: string;
  readonly intro: string;
  readonly updated: string;
  readonly blocks: readonly LegalBlock[];
}

/**
 * "Last reviewed" date for the legal pages. A reviewed date is a claim about
 * the document rather than about the product, so it is set by hand and has no
 * source file — bump it whenever the copy below changes.
 */
const UPDATED = '2026-11-30';

export const privacy: LegalPage = {
  title: 'Privacy',
  description:
    'What SleepGuardian stores, where it stores it, and the short answer to whether it talks to the internet. It does not.',
  intro:
    'SleepGuardian has no servers, no accounts and no network code. This page describes the files it writes on your own machine, in plain language.',
  updated: UPDATED,
  blocks: [
    {
      heading: 'The short version',
      paragraphs: [
        'SleepGuardian does not send anything anywhere. It contains no network requests, no telemetry, no analytics and no update check. The only machine it ever talks to is the one it is installed on.',
        'Your schedule and your history are written to a local database on that machine. Nothing is uploaded, backed up to a cloud service, or shared with anyone, including Approxy.',
      ],
    },
    {
      heading: 'What is stored on your machine',
      paragraphs: [
        'SleepGuardian keeps your schedule, settings and sleep history on your PC. It may also keep local diagnostic information to help explain problems. This information stays on your device.',
      ],
    },
    {
      heading: 'Your admin password',
      paragraphs: [
        'If you choose a password, it is protected on your device and is not sent online. SleepGuardian cannot retrieve it for you if you forget it.',
      ],
    },
    {
      heading: 'Installing and removing SleepGuardian',
      paragraphs: [
        'SleepGuardian needs permission to install and enforce your schedule. Its installer removes the components it added when you uninstall.',
      ],
    },
    {
      heading: 'This website',
      paragraphs: [
        'This site is a static set of pages. It sets no cookies, runs no analytics, embeds no third-party scripts, and has no user accounts. If you email Approxy, the only place that message exists is the inbox of the person you sent it to.',
      ],
    },
    {
      heading: 'Deleting your data',
      paragraphs: [
        'Uninstalling keeps your history and settings on this PC so reinstalling does not lose your streak. If you also want to remove that local data, contact Approxy for guidance.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        'If anything on this page does not match what the software does when you run it, please say so at approxy-dev@gmail.com. That is a bug report and we would rather have it.',
      ],
    },
  ],
};

export const terms: LegalPage = {
  title: 'Terms',
  description: 'Basic terms for using the SleepGuardian software and this website.',
  intro:
    'Short terms for a small piece of Windows software. They are written to be read, not to be survived.',
  updated: UPDATED,
  blocks: [
    {
      heading: 'Licence',
      paragraphs: [
        'SleepGuardian is provided for personal, non-commercial use. You may use, copy, modify and distribute it for that purpose, on that condition.',
        'The software is provided as-is, with no warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose and non-infringement.',
      ],
    },
    {
      heading: 'Acceptable use',
      paragraphs: [
        'SleepGuardian is a self-imposed curfew. It shuts a computer down and locks a screen. Installing it on a machine you do not own, or on a machine other people depend on without knowing, is not something you are permitted to do.',
        'Use it responsibly. The licence that ships with the software says the same thing in one line, and that line is the whole of it.',
      ],
    },
    {
      heading: 'What the software does not promise',
      paragraphs: [
        'SleepGuardian is designed to make casual changes harder. It cannot make an active curfew impossible to override, and the security page explains that limit.',
        'A commitment device raises the cost of breaking your own rules. It does not make breaking them impossible, and no piece of software running on a machine you control can.',
      ],
    },
    {
      heading: 'This website',
      bullets: [
        'Content is provided as-is. We correct inaccuracies when we learn of them; we do not warrant that the site is complete or current at any moment.',
        'Links to your own email address are the only interactive elements on this site beyond navigation.',
        'The downloadable build, when one is published, is provided as-is and unsigned until Approxy obtains a code-signing certificate.',
      ],
    },
    {
      heading: 'Liability',
      paragraphs: [
        'To the fullest extent permitted by law, Approxy is not liable for any damage arising from the use of, or inability to use, SleepGuardian or this site. Unforeseen work losses caused by a forced shutdown at 1 a.m. are your own.',
      ],
    },
    {
      heading: 'Changes and contact',
      paragraphs: [
        'These terms may change as the software changes; the date at the top of the page shows when they were last revised.',
        'Questions go to approxy-dev@gmail.com.',
      ],
    },
  ],
};

export const security: LegalPage = {
  title: 'Security',
  description:
    'What SleepGuardian is designed to do, and the limits of a bedtime commitment on your own PC.',
  intro:
    'SleepGuardian is a commitment device, not a security product. It makes it harder to abandon a bedtime on impulse, while being clear about what software on your own PC can and cannot guarantee.',
  updated: UPDATED,
  blocks: [
    {
      heading: 'What SleepGuardian is designed to do',
      paragraphs: [
        'SleepGuardian helps you follow a curfew by shutting your PC down at the time you choose and keeping the schedule in effect until morning. It is built to resist casual changes during an active commitment.',
      ],
    },
    {
      heading: 'What to expect',
      bullets: [
        'Your curfew continues through normal use of the PC, including restarting during the scheduled lock period.',
        'A determined person with control of the computer can still defeat local software. SleepGuardian cannot make that impossible.',
        'You can always choose to power the computer off yourself. SleepGuardian is meant to support your decision, not take control away from you.',
      ],
    },
    {
      heading: 'Changing your mind',
      paragraphs: [
        'An active commitment is intentionally harder to change on impulse. Before setting a schedule, choose a time that works for you and make sure you are ready to follow it.',
      ],
      bullets: [
        'Use the options shown in SleepGuardian if your plans change.',
        'A weekly grace hour may be available as a limited exception. SleepGuardian shows when you can use it.',
        'Uninstalling is not available while a commitment is active.',
      ],
      note: 'SleepGuardian is a commitment device, not a cage. If you are not ready for an active curfew, do not set one yet.',
    },
    {
      heading: 'The weekly grace hour',
      paragraphs: [
        'A limited extra hour may become available once a week as you build your streak. Using it extends that night’s curfew by one hour; it does not disable your schedule. If you set a password, SleepGuardian will ask for it when you use the pass.',
      ],
    },
    {
      heading: 'Disabling and uninstalling',
      paragraphs: [
        'You can uninstall after clearing your active commitment through the options in SleepGuardian. If you run into a problem, contact support for help.',
      ],
    },
    {
      heading: 'Reporting a problem',
      paragraphs: [
        'If the software does something this page says it should not, email approxy-dev@gmail.com with what you did and what happened instead.',
      ],
    },
  ],
};

export const notFound = {
  title: 'This page went to bed',
  lede: 'The address you followed does not exist on this site. Nothing is broken on your end.',
  cta: 'Back to the top',
} as const;
