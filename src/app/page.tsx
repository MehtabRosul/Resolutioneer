import { VideoProcessor } from '@/components/video-processor';

export default function Home() {
  return (
    <div className="flex-1 w-full flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl">
        <VideoProcessor />
      </div>
    </div>
  );
}
