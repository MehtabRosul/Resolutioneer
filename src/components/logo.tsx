import { Clapperboard } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)} aria-label="Resolutioneer Logo">
      <Clapperboard className="h-6 w-6 text-primary" />
      <span className="font-bold text-lg text-foreground font-headline">
        Resolutioneer
      </span>
    </div>
  );
}
