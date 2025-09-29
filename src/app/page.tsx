import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import EmergencyServices from '@/components/emergency-services';
import BhashiniTranslator from '@/components/bhashini-translator';
import placeholderImages from '@/lib/placeholder-images.json';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = placeholderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-primary/10">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary font-headline">
              Your Health, In Your Language.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Nirog is a multi-language platform connecting you with healthcare professionals. Find doctors, book appointments, and manage your health with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="/search">Find a Doctor <ArrowRight className="ml-2" /></Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#emergency">Emergency Services</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-auto">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover rounded-xl shadow-2xl"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </section>

      <section id="emergency" className="w-full py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Emergency Healthcare</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Find nearby hospitals and clinics for immediate care. Your location is used to find the closest services. If permission is denied, a default list for Bhopal is shown.
            </p>
          </div>
          <EmergencyServices />
        </div>
      </section>

      <section className="w-full py-20 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="max-w-4xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="text-center text-3xl md:text-4xl font-bold font-headline">Translate Medical Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground mb-6">
                Powered by Bhashini, this tool helps you translate medical content between English, Hindi, and Tamil.
              </p>
              <BhashiniTranslator />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
