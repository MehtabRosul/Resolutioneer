'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

function NavLinks({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();
  const commonClasses = 'transition-colors hover:text-primary';
  
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
  ];

  return (
    <>
      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
        {navItems.map(item => (
           <Link
              key={item.href}
              href={item.href}
              className={cn(
                commonClasses,
                pathname === item.href
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              {item.label}
            </Link>
        ))}
      </nav>
      
      {/* Mobile Nav */}
      <nav className="flex flex-col gap-4 md:hidden">
        {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onLinkClick}
              className={cn(
                'text-lg font-medium',
                commonClasses,
                pathname === item.href
                  ? 'text-primary'
                  : 'text-muted-foreground'
              )}
            >
              {item.label}
            </Link>
        ))}
        <Button asChild size="lg" className="mt-4">
          <Link
            href="/compress"
            onClick={onLinkClick}
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Compress File
          </Link>
        </Button>
      </nav>
    </>
  );
}

export function AppHeader() {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm shadow-primary/5">
      <div className="container flex h-16 items-center">
        <div className="mr-auto flex items-center">
          <Link
            href="/"
            className="flex items-center space-x-2"
            onClick={() => setSheetOpen(false)}
          >
            <Logo />
          </Link>
        </div>

        {isClient && <NavLinks />}
        
        <div className="flex items-center justify-end space-x-2 ml-auto md:ml-4">
          <Button asChild className="hidden sm:flex">
            <Link href="/compress">
              <Sparkles className="mr-2 h-4 w-4" />
              Compress File
            </Link>
          </Button>

          {/* Mobile Navigation Trigger */}
          <div className="md:hidden">
            {isClient && (
              <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <div className="p-4">
                     <div className="mb-8">
                        <Link
                          href="/"
                          className="flex items-center space-x-2"
                          onClick={() => setSheetOpen(false)}
                        >
                          <Logo />
                        </Link>
                      </div>
                      <NavLinks onLinkClick={() => setSheetOpen(false)} />
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
