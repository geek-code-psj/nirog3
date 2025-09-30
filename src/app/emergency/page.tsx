import EmergencyServices from '@/components/emergency-services';
import MapPlaceholder from '@/components/map-placeholder';

export default function EmergencyPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Emergency Services</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
          Find nearby hospitals and clinics for immediate care. If location access is denied, a default list for Bhopal is shown.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="lg:order-2">
            <div className="sticky top-20">
                <MapPlaceholder />
            </div>
        </div>
        <div className="lg:order-1">
          <EmergencyServices />
        </div>
      </div>
    </div>
  );
}
