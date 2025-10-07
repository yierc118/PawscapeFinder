import { useState, useMemo, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import MapView, { Park } from '@/components/MapView';
import SearchBar from '@/components/SearchBar';
import BottomNavigation from '@/components/BottomNavigation';
import ParkDetailPanel from '@/components/ParkDetailPanel';
import FilterSheet from '@/components/FilterSheet';
import OnboardingDialog, { UserProfile } from '@/components/OnboardingDialog';

const STORAGE_KEY = 'pawscape_user_profile';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [selectedPark, setSelectedPark] = useState<Park | null>(null);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  // Initialize as null to indicate loading state, preventing flash
  const [showOnboarding, setShowOnboarding] = useState<boolean | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Check localStorage for existing profile on mount
  useEffect(() => {
    const storedProfile = localStorage.getItem(STORAGE_KEY);
    if (storedProfile) {
      try {
        const profile = JSON.parse(storedProfile) as UserProfile;
        if (profile.onboardingComplete) {
          setUserProfile(profile);
          setShowOnboarding(false);
        } else {
          setShowOnboarding(true);
        }
      } catch (error) {
        console.error('Error parsing stored profile:', error);
        setShowOnboarding(true);
      }
    } else {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setUserProfile(profile);
    setShowOnboarding(false);
  };

  // Fetch parks from API
  const { data: parks = [], isLoading, error } = useQuery<Park[]>({
    queryKey: ['/api/parks'],
  });

  // Filter parks based on search and district selection
  const filteredParks = useMemo(() => {
    let filtered = parks;

    // Filter by district
    if (selectedDistricts.length > 0 && !selectedDistricts.includes('all')) {
      filtered = filtered.filter(park => selectedDistricts.includes(park.district));
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(park => 
        park.name.toLowerCase().includes(query) ||
        park.address.toLowerCase().includes(query) ||
        park.district.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, selectedDistricts, parks]);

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

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading parks...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="flex items-center justify-center h-screen p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-semibold text-foreground">Unable to load parks</h2>
          <p className="text-muted-foreground">
            We couldn't fetch park data from the government API. Please try again later.
          </p>
        </div>
      </div>
    );
  }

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

      {/* Onboarding Dialog - only render when state is determined */}
      {showOnboarding !== null && (
        <OnboardingDialog 
          open={showOnboarding}
          onComplete={handleOnboardingComplete}
        />
      )}
    </div>
  );
}
