import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react';

interface VillageMetrics {
  waterSupply: number;
  electrification: number;
  education: number;
  healthcare: number;
  roadConnectivity: number;
  employment: number;
}

interface VillageCardProps {
  id: string;
  name: string;
  district: string;
  block: string;
  population: number;
  adarshScore: number;
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
  metrics: VillageMetrics;
  verificationStatus: 'verified' | 'pending' | 'unverified';
  onViewDetails?: (id: string) => void;
}

export default function VillageCard({
  id,
  name,
  district,
  block,
  population,
  adarshScore,
  trend,
  lastUpdated,
  metrics,
  verificationStatus,
  onViewDetails
}: VillageCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStatusIcon = () => {
    switch (verificationStatus) {
      case 'verified':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return <XCircle className="h-4 w-4 text-red-600" />;
    }
  };

  const getStatusBadge = () => {
    const variants = {
      verified: 'default',
      pending: 'secondary', 
      unverified: 'destructive'
    } as const;
    
    return (
      <Badge variant={variants[verificationStatus]} className="text-xs">
        {verificationStatus}
      </Badge>
    );
  };

  const averageMetrics = Object.values(metrics).reduce((sum, val) => sum + val, 0) / Object.keys(metrics).length;

  return (
    <Card className="hover-elevate" data-testid={`village-card-${id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{name}</CardTitle>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              {district} District, {block} Block
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            {getStatusBadge()}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Population and Score */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{population.toLocaleString()} people</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-lg font-semibold ${getScoreColor(adarshScore)}`}>
              {adarshScore}
            </span>
            <span className="text-sm text-muted-foreground">/100</span>
            {trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
            {trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Adarsh Score</span>
            <span>{adarshScore}%</span>
          </div>
          <Progress value={adarshScore} className="h-2" />
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-muted-foreground">Water Supply</span>
            <div className="font-medium">{metrics.waterSupply}%</div>
          </div>
          <div>
            <span className="text-muted-foreground">Electrification</span>
            <div className="font-medium">{metrics.electrification}%</div>
          </div>
          <div>
            <span className="text-muted-foreground">Education</span>
            <div className="font-medium">{metrics.education}%</div>
          </div>
          <div>
            <span className="text-muted-foreground">Healthcare</span>
            <div className="font-medium">{metrics.healthcare}%</div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
          <Calendar className="h-3 w-3" />
          Last updated: {lastUpdated}
        </div>

        {/* Action Button */}
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full"
          onClick={() => onViewDetails?.(id)}
          data-testid={`button-view-details-${id}`}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}