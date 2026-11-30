import type { Metadata, Viewport } from 'next';
import { Manrope, JetBrains_Mono } from 'next/font/google';
import { SkipLink } from '@/components/layout/SkipLink';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { buildMetadata, meta, themeColors } from '@/content/meta';
import { siteConfig } from '@/config/site';
import { themeInitScript } from '@/config/theme';
import './globals.css';

/**
 * Typography.
 *
 * The app uses Segoe UI and Consolas (MainWindow.xaml, CountdownOverlay.xaml).
 * Manrope gives the marketing site a more distinctive display voice. The
 * faithful app recreations keep the Windows UI typography. JetBrains Mono
 * stays limited to countdown digits and other numeric product details.
 */
const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  // Keep the decorative countdown font out of the critical preload queue.
  preload: false,
  weight: ['400', '600', '700'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  ...buildMetadata({ title: meta.title, description: meta.description, path: '/' }),
  /** Required so relative OpenGraph image paths resolve to absolute URLs. */
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.developer }],
  creator: siteConfig.developer,
  publisher: siteConfig.developer,
  category: 'Utilities',
  formatDetection: { email: false, address: false, telephone: false },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/brand/app-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/app-64.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: themeColors,
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Identity link back to the developer's GitHub profile. github.com has
          no sitemap for user profiles, so an inbound anchor of this shape is
          the only discovery path a crawler gets. `rel="me"` doubles as the
          rel-me verification microformat used by IndieWeb identity providers.
        */}
        <link rel="me" href={siteConfig.githubUrl} />
        {/*
          Resolve and apply the colour theme before first paint. Without this the
          page would render dark, then flash to light for anyone who chose it.
          The script only sets an attribute React does not manage, and
          `suppressHydrationWarning` on <html> acknowledges that.
        */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <SkipLink />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
