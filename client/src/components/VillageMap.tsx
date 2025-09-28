import { useEffect, useRef } from 'react';

interface Village {
  id: string;
  name: string;
  lat: number;
  lng: number;
  adarshScore: number;
  population: number;
  district: string;
  block: string;
}

interface VillageMapProps {
  villages: Village[];
  onVillageSelect?: (village: Village) => void;
  selectedVillageId?: string;
}


export default function VillageMap({ villages, onVillageSelect, selectedVillageId }: VillageMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e'; // green
    if (score >= 60) return '#eab308'; // yellow
    if (score >= 40) return '#f97316'; // orange
    return '#ef4444'; // red
  };

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize Leaflet map
    const L = (window as any).L;
    if (!L) {
      console.warn('Leaflet not loaded, showing placeholder map');
      return;
    }

    const map = L.map(mapRef.current).setView([20.5937, 78.9629], 6);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add village markers
    villages.forEach(village => {
      const marker = L.circleMarker([village.lat, village.lng], {
        radius: selectedVillageId === village.id ? 12 : 8,
        fillColor: getScoreColor(village.adarshScore),
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      }).addTo(map);

      marker.bindPopup(`
        <div class="p-2 min-w-[200px]">
          <h3 class="font-semibold text-sm">${village.name}</h3>
          <div class="text-xs text-muted-foreground mt-1">
            <p>${village.district} District, ${village.block} Block</p>
            <p>Population: ${village.population.toLocaleString()}</p>
          </div>
          <div class="mt-2">
            <div class="flex items-center justify-between">
              <span class="text-xs">Adarsh Score</span>
              <span class="text-sm font-medium" style="color: ${getScoreColor(village.adarshScore)}">
                ${village.adarshScore}/100
              </span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
              <div class="h-2 rounded-full" style="width: ${village.adarshScore}%; background-color: ${getScoreColor(village.adarshScore)}"></div>
            </div>
          </div>
        </div>
      `);

      marker.on('click', () => onVillageSelect?.(village));
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [villages, selectedVillageId, onVillageSelect]);

  // Fallback UI when Leaflet is not available
  if (typeof window !== 'undefined' && !(window as any).L) {
    return (
      <div className="h-full w-full rounded-md overflow-hidden bg-muted flex items-center justify-center" data-testid="village-map">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">Interactive Village Map</h3>
          <p className="text-muted-foreground text-sm mb-4">Map showing {villages.length} villages with real-time Adarsh scores</p>
          <div className="grid grid-cols-1 gap-2 max-w-sm mx-auto">
            {villages.map(village => (
              <div 
                key={village.id}
                className="flex items-center justify-between p-2 bg-background rounded border cursor-pointer hover-elevate"
                onClick={() => onVillageSelect?.(village)}
              >
                <div>
                  <div className="font-medium text-sm">{village.name}</div>
                  <div className="text-xs text-muted-foreground">{village.district}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium" style={{ color: getScoreColor(village.adarshScore) }}>
                    {village.adarshScore}/100
                  </div>
                  <div className="text-xs text-muted-foreground">{village.population.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-md overflow-hidden" data-testid="village-map">
      <div ref={mapRef} className="h-full w-full" />
    </div>
  );
}