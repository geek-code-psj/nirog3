import Image from 'next/image';

interface MapPlaceholderProps {
  lat?: number;
  lng?: number;
}

export default function MapPlaceholder({ lat, lng }: MapPlaceholderProps) {
  // In a real app, this would use a mapping library like Google Maps or Leaflet.
  // Here, we just show a static image. If we have coordinates, we could use a static map API.
  const mapImageUrl = lat && lng 
    ? `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=13&size=600x400&key=YOUR_API_KEY`
    : 'https://picsum.photos/seed/map/1200/800';

  return (
    <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden bg-muted shadow-inner">
      <Image 
        src={mapImageUrl}
        alt="Map placeholder"
        fill
        className="object-cover"
        data-ai-hint="map city"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
        <p className="text-white text-lg font-semibold bg-black/50 px-4 py-2 rounded-md">Map Placeholder</p>
      </div>
       <p className="absolute bottom-2 left-2 text-xs text-white bg-black/50 p-1 rounded">
        {lat && lng ? `Showing map for ${lat.toFixed(4)}, ${lng.toFixed(4)}` : 'Showing generic map'}
      </p>
    </div>
  );
}
