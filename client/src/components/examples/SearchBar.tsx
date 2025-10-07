import { useState } from 'react';
import SearchBar from '../SearchBar';

export default function SearchBarExample() {
  const [searchValue, setSearchValue] = useState('');

  return (
    <div className="h-screen w-full bg-muted relative">
      <SearchBar 
        value={searchValue}
        onChange={setSearchValue}
        onFilterClick={() => console.log('Filter clicked')}
      />
    </div>
  );
}
