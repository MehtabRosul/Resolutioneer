import { VideoProcessor } from '@/components/video-processor';
import { FileUp } from 'lucide-react';

export default function CompressPage() {
  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-grid-pattern">
      <div className="w-full max-w-2xl mx-auto">
        <VideoProcessor />
      </div>
      <style jsx global>{`
        .bg-grid-pattern {
          background-image: radial-gradient(circle at center, hsl(var(--primary)/0.05) 0, hsl(var(--primary)/0.05) 1px, transparent 1px, transparent 100%);
          background-size: 2rem 2rem;
        }
      `}</style>
    </div>
  );
}
