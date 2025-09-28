import { useState } from 'react';
import EvidenceViewer from '@/components/EvidenceViewer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Shield, 
  Eye,
  Download,
  Calendar,
  Hash
} from 'lucide-react';

//todo: remove mock functionality
const mockEvidence = [
  {
    id: 'ev-001',
    title: 'Water Pump Installation Complete',
    description: 'New hand pump installed in village center. Community members gathered for inauguration ceremony.',
    type: 'photo' as const,
    reportId: 'RPT-001',
    submittedBy: 'Priya Sharma (Field Worker)',
    submittedAt: '2 hours ago',
    location: 'Village Center, Sundarpur',
    hash: 'a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456',
    verificationStatus: 'verified' as const,
    fileUrl: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop&crop=center',
    fileSize: '2.4 MB',
    category: 'Water Supply'
  },
  {
    id: 'ev-002',
    title: 'School Building Assessment',
    description: 'Documentation of structural issues in classroom building requiring immediate attention.',
    type: 'document' as const,
    reportId: 'RPT-002',
    submittedBy: 'Raj Kumar (Inspector)',
    submittedAt: '6 hours ago',
    location: 'Primary School, Ramgarh',
    hash: 'b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef1234567',
    verificationStatus: 'pending' as const,
    fileUrl: '',
    fileSize: '1.8 MB',
    category: 'Education'
  },
  {
    id: 'ev-003',
    title: 'Power Infrastructure Damage',
    description: 'Storm damage to electrical transformer and power lines affecting entire block.',
    type: 'photo' as const,
    reportId: 'RPT-003',
    submittedBy: 'Anita Singh (Technician)',
    submittedAt: '1 day ago',
    location: 'Main Road, Krishnanagar',
    hash: 'c3d4e5f6789012345678901234567890abcdef1234567890abcdef12345678',
    verificationStatus: 'flagged' as const,
    fileUrl: 'https://images.unsplash.com/photo-1530841344095-b2893194aedd?w=400&h=300&fit=crop&crop=center',
    fileSize: '3.1 MB',
    category: 'Electrification'
  }
];

export default function EvidencePage() {
  const [selectedEvidence, setSelectedEvidence] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredEvidence = mockEvidence.filter(evidence => {
    const matchesSearch = evidence.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         evidence.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         evidence.submittedBy.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = activeTab === 'all' || evidence.verificationStatus === activeTab;
    
    return matchesSearch && matchesTab;
  });

  const currentEvidence = selectedEvidence 
    ? mockEvidence.find(e => e.id === selectedEvidence)
    : null;

  if (currentEvidence) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => setSelectedEvidence(null)}
            data-testid="button-back-to-evidence"
          >
            ← Back to Evidence
          </Button>
        </div>
        <EvidenceViewer 
          evidence={currentEvidence}
          onDownload={(id) => console.log('Download evidence:', id)}
          onVerify={(id) => console.log('Verify evidence:', id)}
        />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6" data-testid="evidence-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Evidence Management</h1>
          <p className="text-muted-foreground">Review and verify submitted evidence with cryptographic integrity</p>
        </div>
        <Button variant="outline" data-testid="button-evidence-filters">
          <Filter className="h-4 w-4 mr-2" />
          Advanced Filters
        </Button>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search evidence by title, category, or submitter..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-evidence"
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all-evidence">All Evidence</TabsTrigger>
          <TabsTrigger value="pending" data-testid="tab-pending-evidence">Pending Review</TabsTrigger>
          <TabsTrigger value="verified" data-testid="tab-verified-evidence">Verified</TabsTrigger>
          <TabsTrigger value="flagged" data-testid="tab-flagged-evidence">Flagged</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvidence.map((evidence) => (
              <Card 
                key={evidence.id} 
                className="hover-elevate cursor-pointer"
                onClick={() => setSelectedEvidence(evidence.id)}
                data-testid={`evidence-card-${evidence.id}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base line-clamp-2">{evidence.title}</CardTitle>
                    <Badge 
                      variant={evidence.verificationStatus === 'verified' ? 'default' : 
                              evidence.verificationStatus === 'pending' ? 'secondary' : 'destructive'}
                      className="text-xs ml-2"
                    >
                      {evidence.verificationStatus}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {/* Preview */}
                  <div className="h-32 bg-muted rounded-md flex items-center justify-center">
                    {evidence.type === 'photo' ? (
                      evidence.fileUrl ? (
                        <img 
                          src={evidence.fileUrl}
                          alt={evidence.title}
                          className="w-full h-full object-cover rounded-md"
                        />
                      ) : (
                        <Eye className="h-8 w-8 text-muted-foreground" />
                      )
                    ) : (
                      <div className="text-center">
                        <Shield className="h-8 w-8 text-muted-foreground mx-auto mb-1" />
                        <p className="text-xs text-muted-foreground">Document</p>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Category:</span>
                      <Badge variant="outline" className="text-xs">{evidence.category}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Size:</span>
                      <span>{evidence.fileSize}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Submitted:</span>
                      <span>{evidence.submittedAt}</span>
                    </div>
                  </div>

                  {/* Hash Preview */}
                  <div className="border rounded p-2 bg-muted/30">
                    <div className="flex items-center gap-1 mb-1">
                      <Hash className="h-3 w-3 text-primary" />
                      <span className="text-xs font-medium">Verification Hash</span>
                    </div>
                    <div className="font-mono text-xs text-muted-foreground truncate">
                      {evidence.hash.slice(0, 16)}...
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1 text-xs">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 text-xs">
                      <Download className="h-3 w-3 mr-1" />
                      Download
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