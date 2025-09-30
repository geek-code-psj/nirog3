import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import BhashiniTranslator from '@/components/bhashini-translator';
import placeholderImages from '@/lib/placeholder-images.json';
import { ArrowRight, HeartPulse, Stethoscope, BookOpen } from 'lucide-react';
import DoctorCard from '@/components/doctor-card';
import { fetchDoctors } from '@/lib/firebase/doctors';
import ContentTile from '@/components/content-tile';
import { mockLearningContent } from '@/lib/mocks/learning';

export default async function Home() {
  const heroImage = placeholderImages.find((img) => img.id === 'hero-1');
  const featuredDoctors = (await fetchDoctors()).slice(0, 3);
  const featuredContent = mockLearningContent.slice(0, 3);

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-primary/10">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary font-headline">
              Your Health, In Your Language.
            </h1>
            <div className="text-lg md:text-xl text-muted-foreground">
              Nirog is a multi-language platform connecting you with healthcare professionals. Find doctors, book appointments, and manage your health with ease.
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="/search">Find a Doctor <ArrowRight className="ml-2" /></Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/emergency">Emergency Services</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-96">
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

       <section id="features" className="w-full py-20 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Comprehensive Healthcare at Your Fingertips</h2>
          <div className="text-muted-foreground max-w-3xl mx-auto mb-12">
            From finding the right specialist to expanding your health knowledge, Nirog offers a complete ecosystem for your well-being.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Stethoscope className="h-12 w-12 mx-auto text-primary" />
                <CardTitle className="mt-4">Find Doctors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Search our network of verified doctors by specialty, location, or symptoms.</p>
                <Button variant="link" asChild className="mt-4"><Link href="/search">Search Now <ArrowRight /></Link></Button>
              </CardContent>
            </Card>
             <Card className="text-center">
              <CardHeader>
                <HeartPulse className="h-12 w-12 mx-auto text-primary" />
                <CardTitle className="mt-4">Emergency Help</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Quickly find nearby hospitals and clinics for urgent medical needs.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/emergency">Find Help <ArrowRight /></Link></Button>
              </CardContent>
            </Card>
             <Card className="text-center">
              <CardHeader>
                <BookOpen className="h-12 w-12 mx-auto text-primary" />
                <CardTitle className="mt-4">Learn & Grow</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Access a library of videos, articles, and quizzes to improve your health literacy.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/learn">Browse Library <ArrowRight /></Link></Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

       <section id="featured-doctors" className="w-full py-20 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
           <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Meet Our Top Doctors</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Choose from a wide range of experienced and verified healthcare professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/search">View All Doctors</Link>
            </Button>
          </div>
        </div>
       </section>

      <section className="w-full py-20 md:py-24 bg-background">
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

       <section id="learning-spotlight" className="w-full py-20 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
           <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Knowledge is Health</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Empower yourself with curated content from medical experts.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredContent.map(item => (
               <Link key={item.id} href="/learn">
                <ContentTile content={item} />
              </Link>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary">
              <Link href="/learn">Explore Learning Library</Link>
            </Button>
          </div>
        </div>
       </section>
    </div>
  );
}
