import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getPortfolio } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

/** Base metadata — override in individual pages for custom OG tags. */
export async function generateMetadata() {
  const { profile } = await getPortfolio();
  const title = `${profile.name} | ${profile.role}`;
  return {
    metadataBase: new URL('https://your-portfolio.vercel.app'), // ← replace with your domain
    title: {
      default: title,
      template: `%s | ${profile.name}`,
    },
    description: profile.tagline,
    keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'MongoDB', 'JavaScript'],
    authors: [{ name: profile.name }],
    creator: profile.name,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: 'https://your-portfolio.vercel.app',
      siteName: `${profile.name} | Portfolio`,
      title,
      description: profile.tagline,
      images: [
        {
          url: '/og-image.png', // ← add a 1200×630 image to /public
          width: 1200,
          height: 630,
          alt: `${profile.name} — ${profile.role}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: profile.tagline,
      images: ['/og-image.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export default async function RootLayout({ children }) {
  const { profile, hiddenSections } = await getPortfolio();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Navbar profile={profile} hiddenSections={hiddenSections} />
          <main id="main-content">{children}</main>
          <Footer profile={profile} hiddenSections={hiddenSections} />
        </ThemeProvider>
      </body>
    </html>
  );
}
