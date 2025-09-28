import { useState } from 'react';
import ReportForm from '@/components/ReportForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Plus, 
  Calendar, 
  MapPin, 
  User,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';

//todo: remove mock functionality
const mockReports = [
  {
    id: 'RPT-001',
    title: 'Water Pump Installation Complete',
    category: 'Water Supply',
    priority: 'high',
    status: 'verified',
    submittedBy: 'Priya Sharma',
    submittedAt: '2 hours ago',
    location: 'Village Center, Sundarpur',
    description: 'New hand pump installed and tested. Community members trained on maintenance.'
  },
  {
    id: 'RPT-002',
    title: 'School Attendance Drop',
    category: 'Education',
    priority: 'medium',
    status: 'pending',
    submittedBy: 'Raj Kumar',
    submittedAt: '6 hours ago',
    location: 'Primary School, Ramgarh',
    description: 'Noticed significant drop in attendance over past week. Need investigation.'
  },
  {
    id: 'RPT-003',
    title: 'Power Outage Report',
    category: 'Electrification',
    priority: 'critical',
    status: 'flagged',
    submittedBy: 'Anita Singh',
    submittedAt: '1 day ago',
    location: 'Main Road, Krishnanagar',
    description: 'Transformer damaged during storm. Entire block without power for 18 hours.'
  }
];

export default function ReportsPage() {
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'flagged':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return <FileText className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      verified: 'default',
      pending: 'secondary',
      flagged: 'destructive'
    } as const;
    
    return (
      <Badge variant={variants[status as keyof typeof variants] || 'outline'} className="text-xs">
        {status}
      </Badge>
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'border-l-red-500';
      case 'high': return 'border-l-orange-500';
      case 'medium': return 'border-l-yellow-500';
      default: return 'border-l-blue-500';
    }
  };

  const filteredReports = activeTab === 'all' 
    ? mockReports 
    : mockReports.filter(report => report.status === activeTab);

  if (showForm) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => setShowForm(false)}
            data-testid="button-back-to-reports"
          >
            ← Back to Reports
          </Button>
        </div>
        <ReportForm 
          onSubmit={(data) => {
            console.log('Report submitted:', data);
            setShowForm(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6" data-testid="reports-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Field Reports</h1>
          <p className="text-muted-foreground">Submit and track field observations and evidence</p>
        </div>
        <Button 
          onClick={() => setShowForm(true)}
          data-testid="button-new-report"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Report
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all-reports">All Reports</TabsTrigger>
          <TabsTrigger value="pending" data-testid="tab-pending-reports">Pending</TabsTrigger>
          <TabsTrigger value="verified" data-testid="tab-verified-reports">Verified</TabsTrigger>
          <TabsTrigger value="flagged" data-testid="tab-flagged-reports">Flagged</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card 
                key={report.id} 
                className={`border-l-4 ${getPriorityColor(report.priority)} hover-elevate`}
                data-testid={`report-card-${report.id}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {getStatusIcon(report.status)}
                        {report.title}
                      </CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {report.submittedBy}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {report.submittedAt}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {report.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {report.category}
                      </Badge>
                      {getStatusBadge(report.status)}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {report.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      Report ID: {report.id}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      data-testid={`button-view-report-${report.id}`}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}