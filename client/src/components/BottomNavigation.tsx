import { Map, Heart, PawPrint, Image, Users } from 'lucide-react';
import { useLocation } from 'wouter';

type NavItem = 'pawfect' | 'map' | 'saved' | 'profile' | 'album';

interface BottomNavigationProps {
  active?: NavItem;
  onNavigate?: (item: NavItem) => void;
}

const navRoutes: Record<NavItem, string> = {
  pawfect: '/',
  map: '/',
  saved: '/',
  album: '/',
  profile: '/profile',
};

export default function BottomNavigation({ active, onNavigate }: BottomNavigationProps) {
  const [location, setLocation] = useLocation();
  
  const navItems = [
    { id: 'pawfect' as NavItem, icon: Users, label: 'Paw-fect Match' },
    { id: 'saved' as NavItem, icon: Heart, label: 'Saved' },
    { id: 'map' as NavItem, icon: Map, label: 'Map' },
    { id: 'album' as NavItem, icon: Image, label: 'Album' },
    { id: 'profile' as NavItem, icon: PawPrint, label: 'Profile' },
  ];

  const getActiveItem = (): NavItem => {
    if (active) return active;
    if (location === '/profile') return 'profile';
    return 'map';
  };

  const handleNavClick = (item: NavItem) => {
    const route = navRoutes[item];
    setLocation(route);
    onNavigate?.(item);
  };

  const activeItem = getActiveItem();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-[1003] safe-area-inset-bottom pointer-events-auto">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full hover-elevate active-elevate-2 transition-colors cursor-pointer relative"
              data-testid={`button-nav-${item.id}`}
              type="button"
            >
              <Icon 
                className={`w-6 h-6 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
              />
              <span 
                className={`text-xs ${isActive ? 'text-primary font-medium' : 'text-muted-foreground'}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
