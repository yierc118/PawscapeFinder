import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface FilterSheetProps {
  selectedDistricts: string[];
  onDistrictToggle: (district: string) => void;
  onClose: () => void;
}

const districts = [
  { id: 'all', name: 'All Districts', color: 'bg-primary text-primary-foreground' },
  { id: 'Central and Western', name: 'Central & Western', color: 'bg-green-100 text-green-800 border-green-200' },
  { id: 'Sai Kung', name: 'Sai Kung', color: 'bg-amber-100 text-amber-800 border-amber-200' },
];

export default function FilterSheet({ selectedDistricts, onDistrictToggle, onClose }: FilterSheetProps) {
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-[1001]"
        onClick={onClose}
        data-testid="filter-backdrop"
      />
      
      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-xl z-[1002] animate-in slide-in-from-bottom duration-300 md:left-1/2 md:-translate-x-1/2 md:max-w-md">
        {/* Drag handle */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-12 h-1 bg-muted rounded-full" />
        </div>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            className="rounded-full"
            data-testid="button-close-filter"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Select Districts</p>
            <div className="flex flex-wrap gap-2">
              {districts.map((district) => {
                const isSelected = selectedDistricts.includes(district.id) || 
                  (district.id === 'all' && selectedDistricts.length === 0);
                
                return (
                  <Badge
                    key={district.id}
                    variant={isSelected ? 'default' : 'outline'}
                    className={`cursor-pointer transition-all hover-elevate active-elevate-2 px-4 py-2 ${
                      isSelected && district.id !== 'all' ? district.color : ''
                    }`}
                    onClick={() => onDistrictToggle(district.id)}
                    data-testid={`badge-district-${district.id}`}
                  >
                    {district.name}
                  </Badge>
                );
              })}
            </div>
          </div>
          
          <div className="pt-4">
            <Button 
              className="w-full rounded-full" 
              onClick={onClose}
              data-testid="button-apply-filter"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
