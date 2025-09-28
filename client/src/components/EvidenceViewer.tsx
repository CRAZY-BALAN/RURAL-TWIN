import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Calendar, 
  MapPin, 
  User, 
  Hash, 
  Eye, 
  Download,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';

interface Evidence {
  id: string;
  title: string;
  description: string;
  type: 'photo' | 'document' | 'voice_note';
  reportId: string;
  submittedBy: string;
  submittedAt: string;
  location: string;
  hash: string;
  verificationStatus: 'verified' | 'pending' | 'flagged';
  fileUrl: string;
  fileSize: string;
  category: string;
}

interface EvidenceViewerProps {
  evidence: Evidence;
  onDownload?: (id: string) => void;
  onVerify?: (id: string) => void;
}

export default function EvidenceViewer({ evidence, onDownload, onVerify }: EvidenceViewerProps) {
  const [imageError, setImageError] = useState(false);

  const getStatusIcon = () => {
    switch (evidence.verificationStatus) {
      case 'verified':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'flagged':
        return <XCircle className="h-4 w-4 text-red-600" />;
    }
  };

  const getStatusBadge = () => {
    const variants = {
      verified: 'default',
      pending: 'secondary',
      flagged: 'destructive'
    } as const;

    const labels = {
      verified: 'Verified',
      pending: 'Pending Review',
      flagged: 'Flagged'
    };

    return (
      <Badge variant={variants[evidence.verificationStatus]} className="text-xs">
        {labels[evidence.verificationStatus]}
      </Badge>
    );
  };

  const formatHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
  };

  return (
    <Card data-testid={`evidence-viewer-${evidence.id}`} className="max-w-2xl">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{evidence.title}</CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {evidence.submittedBy}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {evidence.submittedAt}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            {getStatusBadge()}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Evidence Preview */}
        <div className="border rounded-md overflow-hidden">
          {evidence.type === 'photo' && !imageError ? (
            <div className="relative">
              <img 
                src={evidence.fileUrl}
                alt={evidence.title}
                className="w-full h-64 object-cover"
                onError={() => setImageError(true)}
                data-testid="evidence-image"
              />
              <div className="absolute top-2 right-2">
                <Badge variant="secondary" className="bg-black/50 text-white">
                  Photo
                </Badge>
              </div>
            </div>
          ) : (
            <div className="h-64 bg-muted flex items-center justify-center">
              <div className="text-center">
                <Eye className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  {evidence.type === 'document' ? 'Document Preview' : 'Audio Recording'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {evidence.fileSize}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <div>
          <h4 className="font-medium mb-2">Description</h4>
          <p className="text-sm text-muted-foreground">{evidence.description}</p>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Location:</span>
              <span>{evidence.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {evidence.category}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-xs">
              <span className="font-medium">Report ID:</span> {evidence.reportId}
            </div>
            <div className="text-xs">
              <span className="font-medium">File Size:</span> {evidence.fileSize}
            </div>
          </div>
        </div>

        {/* Cryptographic Hash */}
        <div className="border rounded-md p-3 bg-muted/30">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-4 w-4 text-primary" />
            <span className="font-medium text-sm">Verification Hash</span>
          </div>
          <div className="font-mono text-xs break-all bg-background p-2 rounded border">
            <Hash className="h-3 w-3 inline mr-1" />
            {evidence.hash}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            This cryptographic hash ensures the evidence has not been tampered with.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onDownload?.(evidence.id)}
            data-testid="button-download-evidence"
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
          
          {evidence.verificationStatus === 'pending' && (
            <Button 
              size="sm"
              onClick={() => onVerify?.(evidence.id)}
              data-testid="button-verify-evidence"
              className="flex items-center gap-2"
            >
              <Shield className="h-4 w-4" />
              Verify
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}