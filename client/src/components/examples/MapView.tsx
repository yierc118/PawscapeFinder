import MapView, { Park } from '../MapView';

const mockParks: Park[] = [
  {
    id: '1',
    name: 'Belcher Bay Park',
    address: 'Western District, Hong Kong',
    district: 'Central and Western',
    latitude: 22.2850,
    longitude: 114.1350,
    facilities: ['Dog Exercise Area', 'Seating', 'Water Fountain'],
  },
  {
    id: '2',
    name: 'Sun Yat Sen Memorial Park',
    address: 'Sheung Wan, Hong Kong',
    district: 'Central and Western',
    latitude: 22.2875,
    longitude: 114.1450,
    facilities: ['Dog Exercise Area', 'Walking Paths'],
  },
  {
    id: '3',
    name: 'Sai Kung Waterfront Park',
    address: 'Sai Kung, New Territories',
    district: 'Sai Kung',
    latitude: 22.3817,
    longitude: 114.2742,
    facilities: ['Dog Exercise Area', 'Seating', 'Playground'],
  },
];

export default function MapViewExample() {
  return (
    <div className="h-screen w-full">
      <MapView 
        parks={mockParks}
        onParkClick={(park) => console.log('Park clicked:', park.name)}
      />
    </div>
  );
}
