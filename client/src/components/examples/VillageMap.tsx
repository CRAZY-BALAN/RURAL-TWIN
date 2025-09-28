import VillageMap from '../VillageMap';

const mockVillages = [
  {
    id: '1',
    name: 'Sundarpur',
    lat: 26.8467,
    lng: 80.9462,
    adarshScore: 85,
    population: 2450,
    district: 'Lucknow',
    block: 'Sarojininagar'
  },
  {
    id: '2', 
    name: 'Ramgarh',
    lat: 26.7606,
    lng: 80.8636,
    adarshScore: 62,
    population: 1890,
    district: 'Lucknow',
    block: 'Chinhat'
  },
  {
    id: '3',
    name: 'Krishnanagar',
    lat: 26.9124,
    lng: 80.9391,
    adarshScore: 43,
    population: 3120,
    district: 'Lucknow',
    block: 'Gosainganj'
  }
];

export default function VillageMapExample() {
  return (
    <div className="h-96 w-full">
      <VillageMap 
        villages={mockVillages}
        onVillageSelect={(village) => console.log('Selected village:', village.name)}
      />
    </div>
  );
}