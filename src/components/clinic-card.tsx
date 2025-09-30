import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, MapPin, Hospital, Globe } from 'lucide-react';
import type { Clinic } from '@/lib/types';
import { Button } from './ui/button';

interface ClinicCardProps {
  clinic: Clinic;
}

export default function ClinicCard({ clinic }: ClinicCardProps) {
  return (
    <Card className="w-full flex flex-col justify-between shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Hospital className="text-primary"/>
          {clinic.name}
        </CardTitle>
        <CardDescription>
          <Badge variant={clinic.type === 'GOVERNMENT' ? 'secondary' : 'default'}>
            {clinic.type.charAt(0) + clinic.type.slice(1).toLowerCase()}
          </Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 mt-0.5 shrink-0"/>
          <span>{clinic.address}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="w-4 h-4 shrink-0"/>
          <span>{clinic.phone}</span>
        </div>
        <div className="pt-2">
            <h4 className="font-semibold text-sm mb-2">Services</h4>
            <div className="flex flex-wrap gap-2">
                {clinic.services.map(service => (
                    <Badge key={service} variant="outline">{service}</Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button className="w-full"><Phone className="mr-2"/>Call Now</Button>
        <Button variant="outline" className="w-full"><Globe className="mr-2"/>Website</Button>
      </CardFooter>
    </Card>
  );
}
