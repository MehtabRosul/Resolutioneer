import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building, Users, Zap } from 'lucide-react';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-page-image');

  return (
    <div className="bg-secondary flex-1">
      <div className="container mx-auto max-w-5xl py-12 md:py-16 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary-foreground">About Resolutioneer</h1>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Simplifying video for a connected world. We're dedicated to making digital sharing seamless and efficient for everyone.
          </p>
        </div>

        {/* Core Content */}
        <div className="grid md:grid-cols-5 gap-8 items-center">
          {/* Image */}
          <div className="md:col-span-2 relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg group">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-semibold text-xl text-white font-headline">EncryptArx (ECX)</h3>
                <p className="text-sm text-white/80">Innovating for a simpler digital future.</p>
              </div>
          </div>

          {/* Text Content */}
          <div className="md:col-span-3 space-y-6">
            <h2 className="text-2xl md:text-3xl font-headline text-primary">Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              In a world where sharing moments is everything, video quality and file size matter. Resolutioneer was born from a simple idea: video compression should be easy. Whether you're a content creator aiming for the perfect Instagram post, or just trying to send a video to family via WhatsApp, we've got you covered.
            </p>
            <p className="text-muted-foreground">
              Our mission is to provide a fast, intuitive, and powerful tool that empowers anyone to optimize their videos without needing technical expertise. Just upload, select your target platform, and let us handle the rest. We believe in breaking down technical barriers to enhance digital communication.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-background/50">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <Zap className="h-6 w-6 text-primary"/>
                  </div>
                  <div>
                    <h4 className="font-semibold">Our Vision</h4>
                    <p className="text-sm text-muted-foreground">To be the #1 tool for effortless video optimization.</p>
                  </div>
              </div>
               <div className="flex items-start gap-4 p-4 rounded-lg bg-background/50">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <Users className="h-6 w-6 text-primary"/>
                  </div>
                  <div>
                    <h4 className="font-semibold">Who We Are</h4>
                    <p className="text-sm text-muted-foreground">A passionate team at EncryptArx (ECX) building practical tools.</p>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
