import type { Metadata } from 'next';
import { AppHeader } from '@/components/app-header';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { Inter, Lexend } from 'next/font/google';
import { cn } from '@/lib/utils';
import { AppFooter } from '@/components/app-footer';

const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const fontHeadline = Lexend({
  subsets: ['latin'],
  variable: '--font-headline',
});

export const metadata: Metadata = {
  title: 'Resolutioneer',
  description: 'Effortlessly compress your videos for any platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("font-body antialiased min-h-screen flex flex-col", fontBody.variable, fontHeadline.variable)}>
        <AppHeader />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <AppFooter />
        <Toaster />
      </body>
    </html>
  );
}
