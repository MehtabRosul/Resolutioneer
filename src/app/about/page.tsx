import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === "about-page-image");

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <Card className="overflow-hidden shadow-xl">
        <CardHeader className="bg-primary/10">
          <CardTitle className="text-3xl font-headline text-primary">About Resolutioneer</CardTitle>
        </CardHeader>
        <CardContent className="p-8 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-foreground/90">
            <p className="text-lg">
              Welcome to Resolutioneer, your go-to solution for effortless video compression.
            </p>
            <p>
              In a world where sharing moments is everything, video quality and file size matter. Whether you're a content creator aiming for the perfect Instagram post, or just trying to send a video to family via WhatsApp, we've got you covered. Resolutioneer was built to simplify the complex process of video compression, offering pre-configured profiles for all major social media platforms.
            </p>
            <p>
              Our mission is to provide a fast, intuitive, and powerful tool that empowers anyone to optimize their videos without needing technical expertise. Just upload, select your target platform, and let us handle the rest.
            </p>
            <div className="pt-4">
              <h3 className="font-semibold text-primary">A Product of EncryptArx (ECX)</h3>
              <p className="text-sm text-foreground/70">
                Resolutioneer is proudly developed and maintained by the innovative team at EncryptArx (ECX), a company dedicated to building practical and user-friendly digital solutions.
              </p>
            </div>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] rounded-lg overflow-hidden shadow-lg group">
             {aboutImage && (
               <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
