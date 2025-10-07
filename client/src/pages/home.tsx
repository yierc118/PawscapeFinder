import { useState, useEffect } from 'react';
import MapView, { Park } from '@/components/MapView';
import SearchBar from '@/components/SearchBar';
import BottomNavigation from '@/components/BottomNavigation';
import ParkDetailPanel from '@/components/ParkDetailPanel';
import FilterSheet from '@/components/FilterSheet';

// Mock data - TODO: Replace with real API data
const mockParks: Park[] = [
  {
    id: '1',
    name: 'Belcher Bay Park',
    address: 'Victoria Road, Western District, Hong Kong',
    district: 'Central and Western',
    latitude: 22.2850,
    longitude: 114.1350,
    facilities: ['Dog Exercise Area', 'Seating', 'Water Fountain'],
  },
  {
    id: '2',
    name: 'Sun Yat Sen Memorial Park',
    address: 'Eastern Street, Sheung Wan, Hong Kong',
    district: 'Central and Western',
    latitude: 22.2875,
    longitude: 114.1450,
    facilities: ['Dog Exercise Area', 'Walking Paths', 'Playground'],
  },
  {
    id: '3',
    name: 'Victoria Park',
    address: 'Hing Fat Street, Causeway Bay, Hong Kong',
    district: 'Central and Western',
    latitude: 22.2820,
    longitude: 114.1920,
    facilities: ['Dog Exercise Area', 'Jogging Track', 'Seating'],
  },
  {
    id: '4',
    name: 'Sai Kung Waterfront Park',
    address: 'Sai Kung, New Territories',
    district: 'Sai Kung',
    latitude: 22.3817,
    longitude: 114.2742,
    facilities: ['Dog Exercise Area', 'Seating', 'Scenic Views'],
  },
  {
    id: '5',
    name: 'Tai Mong Tsai Recreation Ground',
    address: 'Tai Mong Tsai Road, Sai Kung',
    district: 'Sai Kung',
    latitude: 22.4100,
    longitude: 114.2950,
    facilities: ['Dog Exercise Area', 'Sports Facilities'],
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [selectedPark, setSelectedPark] = useState<Park | null>(null);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [filteredParks, setFilteredParks] = useState<Park[]>(mockParks);

  // Filter parks based on search and district selection
  useEffect(() => {
    let parks = mockParks;

    // Filter by district
    if (selectedDistricts.length > 0 && !selectedDistricts.includes('all')) {
      parks = parks.filter(park => selectedDistricts.includes(park.district));
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      parks = parks.filter(park => 
        park.name.toLowerCase().includes(query) ||
        park.address.toLowerCase().includes(query) ||
        park.district.toLowerCase().includes(query)
      );
    }

    setFilteredParks(parks);
  }, [searchQuery, selectedDistricts]);

  const handleDistrictToggle = (district: string) => {
    if (district === 'all') {
      setSelectedDistricts([]);
    } else {
      setSelectedDistricts(prev => 
        prev.includes(district)
          ? prev.filter(d => d !== district)
          : [...prev, district]
      );
    }
  };

  const handleParkClick = (park: Park) => {
    setSelectedPark(park);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Map */}
      <MapView 
        parks={filteredParks}
        selectedParkId={selectedPark?.id}
        onParkClick={handleParkClick}
      />

      {/* Search Bar */}
      <SearchBar 
        value={searchQuery}
        onChange={setSearchQuery}
        onFilterClick={() => setShowFilterSheet(true)}
      />

      {/* Bottom Navigation */}
      <BottomNavigation 
        active="map"
        onNavigate={(item) => console.log('Navigate to:', item)}
      />

      {/* Park Detail Panel */}
      <ParkDetailPanel 
        park={selectedPark}
        onClose={() => setSelectedPark(null)}
      />

      {/* Filter Sheet */}
      {showFilterSheet && (
        <FilterSheet 
          selectedDistricts={selectedDistricts}
          onDistrictToggle={handleDistrictToggle}
          onClose={() => setShowFilterSheet(false)}
        />
      )}
    </div>
  );
}
