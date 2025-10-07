import { useState } from 'react';
import ParkDetailPanel from '../ParkDetailPanel';
import { Park } from '../MapView';
import { Button } from '@/components/ui/button';

const mockPark: Park = {
  id: '1',
  name: 'Belcher Bay Park',
  address: 'Western District, Hong Kong',
  district: 'Central and Western',
  latitude: 22.2850,
  longitude: 114.1350,
  facilities: ['Dog Exercise Area', 'Seating', 'Water Fountain', 'Walking Paths'],
};

export default function ParkDetailPanelExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="h-screen w-full bg-muted relative">
      <Button 
        onClick={() => setIsOpen(true)}
        className="absolute top-4 left-4 z-10"
      >
        Show Panel
      </Button>
      
      <ParkDetailPanel 
        park={isOpen ? mockPark : null}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
