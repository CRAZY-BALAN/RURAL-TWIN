import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Camera, MapPin, Upload, CheckCircle } from 'lucide-react';

const reportSchema = z.object({
  category: z.string().min(1, 'Category is required'),
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  location: z.string().min(1, 'Location is required'),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  evidenceType: z.enum(['photo', 'document', 'voice_note']).optional(),
});

type ReportForm = z.infer<typeof reportSchema>;

interface ReportFormProps {
  onSubmit?: (data: ReportForm & { evidence?: File }) => void;
  isSubmitting?: boolean;
}

export default function ReportForm({ onSubmit, isSubmitting = false }: ReportFormProps) {
  const [evidence, setEvidence] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ReportForm>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      category: '',
      title: '',
      description: '',
      location: '',
      priority: 'medium',
      evidenceType: 'photo',
    },
  });

  const handleSubmit = (data: ReportForm) => {
    console.log('Submitting report:', data);
    onSubmit?.({ ...data, evidence: evidence || undefined });
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setEvidence(file);
      console.log('Evidence uploaded:', file.name);
    }
  };

  if (isSubmitted) {
    return (
      <Card data-testid="report-submitted">
        <CardContent className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Report Submitted Successfully</h3>
          <p className="text-muted-foreground mb-4">
            Your report has been queued for verification and will be processed within 24 hours.
          </p>
          <Badge variant="secondary">Report ID: RPT-{Date.now().toString().slice(-6)}</Badge>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="report-form">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="h-5 w-5" />
          Submit Field Report
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="water_supply">Water Supply</SelectItem>
                        <SelectItem value="electrification">Electrification</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="roads">Road Connectivity</SelectItem>
                        <SelectItem value="employment">Employment</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Priority</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-priority">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Report Title</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Brief title describing the issue or observation"
                      {...field}
                      data-testid="input-title"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Location
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Specific location within the village"
                      {...field}
                      data-testid="input-location"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Detailed description of the issue, progress, or observation..."
                      className="min-h-[100px]"
                      {...field}
                      data-testid="textarea-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Evidence Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Evidence (Optional)</label>
              <div className="border-2 border-dashed border-muted rounded-md p-4">
                <div className="text-center">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <div className="text-sm">
                    <label htmlFor="evidence-upload" className="cursor-pointer text-primary hover:underline">
                      Upload photo or document
                    </label>
                    <input 
                      id="evidence-upload"
                      type="file" 
                      className="hidden"
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      data-testid="input-evidence"
                    />
                  </div>
                  {evidence && (
                    <div className="mt-2 text-xs text-muted-foreground">
                      Selected: {evidence.name}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button 
                type="submit" 
                disabled={isSubmitting}
                data-testid="button-submit-report"
                className="flex-1"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Report'}
              </Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={() => form.reset()}
                data-testid="button-reset-form"
              >
                Reset
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}