'use client';

import { VideoProcessor } from '@/components/video-processor';

export default function CompressPage() {
  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-grid-pattern">
      <div className="w-full max-w-4xl mx-auto">
        <VideoProcessor />
      </div>
    </div>
  );
}
