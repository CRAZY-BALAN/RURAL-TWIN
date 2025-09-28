import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import VillageMap from './VillageMap';
import MetricsChart from './MetricsChart';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  MapPin, 
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCw
} from 'lucide-react';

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

//todo: remove mock functionality
const mockChartData = [
  { date: 'Jan', adarshScore: 65, waterSupply: 70, electrification: 60, education: 55, healthcare: 68 },
  { date: 'Feb', adarshScore: 68, waterSupply: 72, electrification: 65, education: 58, healthcare: 70 },
  { date: 'Mar', adarshScore: 71, waterSupply: 75, electrification: 68, education: 62, healthcare: 73 },
  { date: 'Apr', adarshScore: 74, waterSupply: 78, electrification: 71, education: 65, healthcare: 76 },
  { date: 'May', adarshScore: 77, waterSupply: 82, electrification: 74, education: 68, healthcare: 78 },
  { date: 'Jun', adarshScore: 79, waterSupply: 85, electrification: 76, education: 71, healthcare: 81 }
];

export default function Dashboard() {
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState('2 minutes ago');

  const totalPopulation = mockVillages.reduce((sum, village) => sum + village.population, 0);
  const averageScore = Math.round(mockVillages.reduce((sum, village) => sum + village.adarshScore, 0) / mockVillages.length);
  const villagesCount = mockVillages.length;

  const handleRefresh = () => {
    console.log('Refreshing dashboard data...');
    setLastUpdated('Just now');
  };

  return (
    <div className="space-y-6 p-6" data-testid="dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Village Development Dashboard</h1>
          <p className="text-muted-foreground">Real-time monitoring of Adarsh Gram initiatives</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Last updated: {lastUpdated}</span>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRefresh}
            data-testid="button-refresh"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Villages</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{villagesCount}</div>
            <p className="text-xs text-muted-foreground">Across 3 districts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Population</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPopulation.toLocaleString()}</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +2.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Adarsh Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageScore}/100</div>
            <Progress value={averageScore} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Verifications</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-yellow-600">3 require urgent review</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map Section */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Village Locations & Scores</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-600" />
                  Live Data
                </Badge>
                {selectedVillage && (
                  <Badge variant="secondary" className="text-xs">
                    Village: {mockVillages.find(v => v.id === selectedVillage)?.name}
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-96">
              <VillageMap 
                villages={mockVillages}
                selectedVillageId={selectedVillage || undefined}
                onVillageSelect={(village) => setSelectedVillage(village.id)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricsChart 
          data={mockChartData}
          title="District-wide Development Trends"
          height={300}
        />
        
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Activity items */}
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Water pump installation verified</p>
                  <p className="text-xs text-muted-foreground">Sundarpur • 2 hours ago</p>
                </div>
                <Badge variant="outline" className="text-xs">Verified</Badge>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Education report pending review</p>
                  <p className="text-xs text-muted-foreground">Ramgarh • 4 hours ago</p>
                </div>
                <Badge variant="secondary" className="text-xs">Pending</Badge>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Monthly score calculation complete</p>
                  <p className="text-xs text-muted-foreground">All villages • 6 hours ago</p>
                </div>
                <Badge variant="outline" className="text-xs">Complete</Badge>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Power outage reported</p>
                  <p className="text-xs text-muted-foreground">Krishnanagar • 8 hours ago</p>
                </div>
                <Badge variant="destructive" className="text-xs">Alert</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}