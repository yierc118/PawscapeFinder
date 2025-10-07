import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom paw marker icon
const createPawIcon = (isSelected: boolean = false) => {
  const color = isSelected ? '#5eb0d4' : '#54a876';
  const size = isSelected ? 40 : 32;
  
  return L.divIcon({
    className: 'custom-paw-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        transition: all 0.2s;
      ">
        <svg width="${size * 0.6}" height="${size * 0.6}" viewBox="0 0 24 24" fill="${color}">
          <path d="M12 2C10.9 2 10 2.9 10 4C10 5.1 10.9 6 12 6C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2M7 7C5.9 7 5 7.9 5 9C5 10.1 5.9 11 7 11C8.1 11 9 10.1 9 9C9 7.9 8.1 7 7 7M17 7C15.9 7 15 7.9 15 9C15 10.1 15.9 11 17 11C18.1 11 19 10.1 19 9C19 7.9 18.1 7 17 7M4 12C2.9 12 2 12.9 2 14C2 15.1 2.9 16 4 16C5.1 16 6 15.1 6 14C6 12.9 5.1 12 4 12M20 12C18.9 12 18 12.9 18 14C18 15.1 18.9 16 20 16C21.1 16 22 15.1 22 14C22 12.9 21.1 12 20 12M12 13C9.8 13 8 14.8 8 17C8 19.2 9.8 21 12 21C14.2 21 16 19.2 16 17C16 14.8 14.2 13 12 13Z"/>
        </svg>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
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
        icon: createPawIcon(isSelected),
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
      marker.setIcon(createPawIcon(isSelected));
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
