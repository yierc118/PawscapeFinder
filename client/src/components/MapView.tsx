import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import pawscapeLogoUrl from '@assets/pawscape_logo_1759824563820.png';

// Custom Pawscape logo marker icon
const createPawscapeIcon = (isSelected: boolean = false) => {
  const size = isSelected ? 48 : 40;
  const borderColor = isSelected ? '#5eb0d4' : '#54a876';
  
  return L.divIcon({
    className: 'custom-pawscape-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        border: 3px solid ${borderColor};
        overflow: hidden;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.1);
        transition: all 0.2s;
        background: white;
      ">
        <img src="${pawscapeLogoUrl}" alt="Park" style="
          width: 100%;
          height: 100%;
          object-fit: cover;
        " />
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
};

export interface Park {
  id: string;
  name: string;
  address: string;
  district: string;
  latitude: number;
  longitude: number;
  facilities?: string[];
}

interface MapViewProps {
  parks: Park[];
  selectedParkId?: string;
  onParkClick?: (park: Park) => void;
}

export default function MapView({ parks, selectedParkId, onParkClick }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
    }).setView([22.3193, 114.1694], 12);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    // Add zoom control to bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    // Add markers for all parks
    parks.forEach(park => {
      const isSelected = park.id === selectedParkId;
      const marker = L.marker([park.latitude, park.longitude], {
        icon: createPawscapeIcon(isSelected),
      }).addTo(mapRef.current!);

      const popupContent = `
        <div style="min-width: 200px;">
          <h3 style="font-weight: 600; margin-bottom: 8px; color: #1e293b;">${park.name}</h3>
          <p style="font-size: 14px; color: #64748b; margin-bottom: 12px;">${park.address}</p>
          <button 
            data-park-id="${park.id}"
            style="
              width: 100%;
              padding: 8px 16px;
              background: #54a876;
              color: white;
              border: none;
              border-radius: 9999px;
              font-weight: 500;
              cursor: pointer;
              font-size: 14px;
            "
          >
            More Details
          </button>
        </div>
      `;

      marker.bindPopup(popupContent);

      marker.on('click', () => {
        if (onParkClick) {
          // Close the popup when opening detail panel
          marker.closePopup();
          onParkClick(park);
        }
      });

      // Handle "More Details" button click
      marker.on('popupopen', () => {
        const button = document.querySelector(`[data-park-id="${park.id}"]`);
        if (button) {
          button.addEventListener('click', () => {
            if (onParkClick) {
              // Close the popup when opening detail panel
              marker.closePopup();
              onParkClick(park);
            }
          });
        }
      });

      markersRef.current[park.id] = marker;
    });
  }, [parks, selectedParkId, onParkClick]);

  // Update marker icons when selection changes
  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      const isSelected = id === selectedParkId;
      marker.setIcon(createPawscapeIcon(isSelected));
    });

    // Pan to selected park
    if (selectedParkId && markersRef.current[selectedParkId]) {
      const park = parks.find(p => p.id === selectedParkId);
      if (park && mapRef.current) {
        mapRef.current.setView([park.latitude, park.longitude], 15, {
          animate: true,
        });
        // Don't open popup when detail panel is showing
        // markersRef.current[selectedParkId].openPopup();
      }
    }
  }, [selectedParkId, parks]);

  return (
    <div ref={mapContainerRef} className="w-full h-full" data-testid="map-container" />
  );
}
