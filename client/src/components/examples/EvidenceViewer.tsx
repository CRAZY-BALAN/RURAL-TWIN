import EvidenceViewer from '../EvidenceViewer';

const mockEvidence = {
  id: 'ev-001',
  title: 'Water Pump Installation Complete',
  description: 'New hand pump installed in village center. Community members gathered for inauguration ceremony. Water quality test results pending.',
  type: 'photo' as const,
  reportId: 'RPT-456789',
  submittedBy: 'Priya Sharma (Field Worker)',
  submittedAt: '2 hours ago',
  location: 'Village Center, Near Community Hall',
  hash: 'a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456',
  verificationStatus: 'verified' as const,
  fileUrl: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop&crop=center',
  fileSize: '2.4 MB',
  category: 'Water Supply'
};

export default function EvidenceViewerExample() {
  return (
    <div className="w-full">
      <EvidenceViewer
        evidence={mockEvidence}
        onDownload={(id) => console.log('Download evidence:', id)}
        onVerify={(id) => console.log('Verify evidence:', id)}
      />
    </div>
  );
}