import { useState } from 'react';
import BottomNavigation from '../BottomNavigation';

export default function BottomNavigationExample() {
  const [active, setActive] = useState<'home' | 'map' | 'saved' | 'profile' | 'album'>('map');

  return (
    <div className="h-screen w-full bg-muted relative">
      <BottomNavigation 
        active={active}
        onNavigate={(item) => {
          console.log('Navigate to:', item);
          setActive(item);
        }}
      />
    </div>
  );
}
