'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Languages, ShieldCheck } from 'lucide-react';
import type { Doctor } from '@/lib/types';
import placeholderImages from '@/lib/placeholder-images.json';
import { useTranslation } from '@/hooks/use-translation';
import Link from 'next/link';


interface DoctorCardProps {
  doctor: Doctor;
  showBookButton?: boolean;
}

export default function DoctorCard({ doctor, showBookButton = true }: DoctorCardProps) {
  const { t } = useTranslation();
  const doctorImage = placeholderImages.find((img) => img.id === doctor.image);

  return (
    <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="flex flex-row items-start gap-4 bg-secondary/30 p-4">
        <Avatar className="h-24 w-24 border-2 border-background shadow-sm">
          {doctorImage ? (
             <AvatarImage src={doctorImage.imageUrl} alt={doctor.name} data-ai-hint={doctorImage.imageHint}/>
          ) : (
            <AvatarImage src={`https://picsum.photos/seed/${doctor.id}/200`} alt={doctor.name} />
          )}
          <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-xl flex items-center gap-2">
            {doctor.name}
            {doctor.isVerified && <ShieldCheck className="w-5 h-5 text-green-500 fill-current" title="Verified"/>}
          </CardTitle>
          <CardDescription className="text-primary font-medium">{doctor.specialty}</CardDescription>
          <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
            <span className="font-bold text-foreground">{doctor.rating}</span>
            <span>({doctor.reviews} reviews)</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-3 p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 shrink-0" />
          <span>{doctor.location}</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <Languages className="w-4 h-4 mt-0.5 shrink-0" />
          <div className="flex flex-wrap gap-1.5">
            {doctor.languages.map((lang) => (
              <Badge key={lang} variant="outline" className="font-normal">
                {lang}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
      {showBookButton && (
        <CardFooter className="p-4">
          <Button className="w-full" asChild>
            <Link href={`/book?doctorId=${doctor.id}`}>{t('bookAppointment')}</Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
