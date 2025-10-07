import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onFilterClick?: () => void;
}

export default function SearchBar({ value, onChange, onFilterClick }: SearchBarProps) {
  return (
    <div className="fixed top-4 left-4 right-4 z-[1000] flex items-center gap-2 pointer-events-none md:left-1/2 md:-translate-x-1/2 md:max-w-2xl">
      <div className="flex-1 flex items-center gap-2 bg-white rounded-full shadow-lg px-4 py-2.5 pointer-events-auto border border-border">
        <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        <Input
          type="search"
          placeholder="Search for parks..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-sm"
          data-testid="input-search"
        />
      </div>
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full shadow-lg pointer-events-auto h-11 w-11"
        onClick={onFilterClick}
        data-testid="button-filter"
      >
        <SlidersHorizontal className="w-5 h-5" />
      </Button>
    </div>
  );
}
