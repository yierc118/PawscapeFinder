import { useState } from 'react';
import FilterSheet from '../FilterSheet';
import { Button } from '@/components/ui/button';

export default function FilterSheetExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);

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

  return (
    <div className="h-screen w-full bg-muted relative">
      <Button 
        onClick={() => setIsOpen(true)}
        className="absolute top-4 left-4 z-10"
      >
        Show Filters
      </Button>
      
      {isOpen && (
        <FilterSheet 
          selectedDistricts={selectedDistricts}
          onDistrictToggle={handleDistrictToggle}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
