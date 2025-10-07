import { X, MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Park } from './MapView';
import ParkStatus from './ParkStatus';

interface ParkDetailPanelProps {
  park: Park | null;
  onClose: () => void;
}

const districtColors: Record<string, string> = {
  'Central and Western': 'bg-green-100 text-green-800 border-green-200',
  'Sai Kung': 'bg-amber-100 text-amber-800 border-amber-200',
  'Kennedy Town': 'bg-blue-100 text-blue-800 border-blue-200',
};

export default function ParkDetailPanel({ park, onClose }: ParkDetailPanelProps) {
  if (!park) return null;

  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        className="fixed inset-0 bg-black/20 z-[1001] md:hidden"
        onClick={onClose}
        data-testid="panel-backdrop"
      />
      
      {/* Panel */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-xl z-[1002] max-h-[80vh] overflow-hidden md:bottom-auto md:right-0 md:top-0 md:left-auto md:w-96 md:rounded-none md:max-h-screen animate-in slide-in-from-bottom md:slide-in-from-right duration-300">
        {/* Drag handle for mobile */}
        <div className="flex justify-center pt-2 pb-1 md:hidden">
          <div className="w-12 h-1 bg-muted rounded-full" />
        </div>
        
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border">
          <div className="flex-1 pr-4">
            <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-park-name">
              {park.name}
            </h2>
            <Badge 
              variant="outline" 
              className={`${districtColors[park.district] || 'bg-gray-100 text-gray-800'} border`}
              data-testid="badge-district"
            >
              {park.district}
            </Badge>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            className="rounded-full flex-shrink-0"
            data-testid="button-close-panel"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(80vh-140px)] md:max-h-[calc(100vh-140px)]">
          {/* Address */}
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Address</p>
                <p className="text-sm text-muted-foreground" data-testid="text-address">
                  {park.address}
                </p>
              </div>
            </div>
          </div>
          
          {/* Facilities */}
          {park.facilities && park.facilities.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">Facilities</p>
              <div className="flex flex-wrap gap-2">
                {park.facilities.map((facility, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary"
                    className="text-xs"
                    data-testid={`badge-facility-${index}`}
                  >
                    {facility}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          {/* Park Status Updates */}
          <ParkStatus parkId={park.id} />
          
          {/* Actions */}
          <div className="space-y-3 pt-4">
            <Button 
              className="w-full rounded-full" 
              size="lg"
              data-testid="button-get-directions"
              onClick={() => console.log('Get directions to:', park.name)}
            >
              <Navigation className="w-4 h-4 mr-2" />
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
