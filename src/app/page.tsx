import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Check, Film, Zap } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
    const heroImage = PlaceHolderImages.find(img => img.id === "landing-hero");
  return (
    <div className="flex-1 w-full flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 lg:py-40 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-primary/20 text-center bg-200% animate-gradient">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tighter text-primary-foreground">
              Effortless Video Compression for Everyone
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Resize, optimize, and prepare your videos for any social media platform with a single click. Fast, simple, and powerful.
            </p>
            <div className="flex justify-center">
              <Button asChild size="lg" className="group">
                <Link href="/compress">
                  Get Started Now <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="p-3 rounded-full bg-primary/10 mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-headline">Lightning Fast</h3>
              <p className="text-muted-foreground">Our powerful engine compresses videos in seconds, not minutes. Get back to creating content faster.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="p-3 rounded-full bg-primary/10 mb-4">
                <Film className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-headline">Platform Perfect</h3>
              <p className="text-muted-foreground">Choose from presets for Instagram, TikTok, WhatsApp, and more to get the perfect format every time.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="p-3 rounded-full bg-primary/10 mb-4">
                <Check className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-headline">Simple Interface</h3>
              <p className="text-muted-foreground">No complicated settings. Just upload your video, pick a profile, and you're done. It's that easy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
        <section id="how-it-works" className="w-full py-16 md:py-24 bg-secondary">
            <div className="container px-4 md:px-6">
                <div className="max-w-xl mx-auto text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">How It Works in 3 Simple Steps</h2>
                    <p className="text-muted-foreground mt-2">From raw footage to ready-to-share in under a minute.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-bold text-xl">1</div>
                            <div>
                                <h3 className="font-semibold text-lg">Upload Your File</h3>
                                <p className="text-muted-foreground">Drag and drop your video or image file, or select it from your device.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-bold text-xl">2</div>
                            <div>
                                <h3 className="font-semibold text-lg">Choose a Profile</h3>
                                <p className="text-muted-foreground">Select an optimization profile, like 'Instagram Story' or 'Web Optimized'.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-bold text-xl">3</div>
                            <div>
                                <h3 className="font-semibold text-lg">Download & Share</h3>
                                <p className="text-muted-foreground">Grab your perfectly compressed file and share it with the world.</p>
                            </div>
                        </div>
                         <div className="pt-4">
                          <Button asChild variant="outline">
                            <Link href="/about">
                              Learn more about us <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                    </div>
                    <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg group">
                        {heroImage && (
                        <Image
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            data-ai-hint={heroImage.imageHint}
                        />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>


      {/* CTA Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold font-headline">Ready to Optimize?</h2>
                <p className="mt-2 opacity-80">Stop worrying about file sizes and start sharing your moments.</p>
              </div>
              <Button asChild size="lg" variant="secondary" className="group flex-shrink-0">
                <Link href="/compress">
                  Compress a File Now <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
