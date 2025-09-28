import { useState } from 'react';
import VillageMap from '@/components/VillageMap';
import VillageCard from '@/components/VillageCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter } from 'lucide-react';

//todo: remove mock functionality
const mockVillages = [
  {
    id: '1',
    name: 'Sundarpur',
    lat: 26.8467,
    lng: 80.9462,
    adarshScore: 85,
    population: 2450,
    district: 'Lucknow',
    block: 'Sarojininagar',
    trend: 'up' as const,
    lastUpdated: '2 hours ago',
    verificationStatus: 'verified' as const,
    metrics: {
      waterSupply: 95,
      electrification: 88,
      education: 92,
      healthcare: 76,
      roadConnectivity: 84,
      employment: 71
    }
  },
  {
    id: '2', 
    name: 'Ramgarh',
    lat: 26.7606,
    lng: 80.8636,
    adarshScore: 62,
    population: 1890,
    district: 'Lucknow',
    block: 'Chinhat',
    trend: 'stable' as const,
    lastUpdated: '4 hours ago',
    verificationStatus: 'pending' as const,
    metrics: {
      waterSupply: 70,
      electrification: 65,
      education: 58,
      healthcare: 62,
      roadConnectivity: 60,
      employment: 55
    }
  },
  {
    id: '3',
    name: 'Krishnanagar',
    lat: 26.9124,
    lng: 80.9391,
    adarshScore: 43,
    population: 3120,
    district: 'Lucknow',
    block: 'Gosainganj',
    trend: 'down' as const,
    lastUpdated: '6 hours ago',
    verificationStatus: 'unverified' as const,
    metrics: {
      waterSupply: 45,
      electrification: 40,
      education: 42,
      healthcare: 48,
      roadConnectivity: 35,
      employment: 38
    }
  }
];

export default function VillagesPage() {
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVillages = mockVillages.filter(village =>
    village.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    village.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
    village.block.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6" data-testid="villages-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Village Management</h1>
          <p className="text-muted-foreground">Monitor and manage village development across districts</p>
        </div>
        <Button variant="outline" data-testid="button-filters">
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search villages, districts, or blocks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-villages"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Village Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <VillageMap 
                  villages={filteredVillages}
                  selectedVillageId={selectedVillage || undefined}
                  onVillageSelect={(village) => setSelectedVillage(village.id)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Village List */}
        <div className="space-y-4">
          {filteredVillages.map((village) => (
            <VillageCard
              key={village.id}
              id={village.id}
              name={village.name}
              district={village.district}
              block={village.block}
              population={village.population}
              adarshScore={village.adarshScore}
              trend={village.trend}
              lastUpdated={village.lastUpdated}
              metrics={village.metrics}
              verificationStatus={village.verificationStatus}
              onViewDetails={(id) => console.log('View details for village:', id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}