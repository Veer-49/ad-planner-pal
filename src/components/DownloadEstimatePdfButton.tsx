import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateCampaignPdf, type CampaignFormData, type CampaignEstimates } from '@/lib/generateCampaignPdf';

interface DownloadEstimatePdfButtonProps {
  toolType: string;
  formData: CampaignFormData;
  estimates: CampaignEstimates;
  disabled?: boolean;
  className?: string;
  buttonText?: string;
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function DownloadEstimatePdfButton({ 
  toolType,
  formData,
  estimates,
  disabled = false, 
  className, 
  buttonText = 'Download Estimate PDF',
  size = 'lg'
}: DownloadEstimatePdfButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    try {
      setIsGenerating(true);
      await generateCampaignPdf(toolType, formData, estimates);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={disabled || isGenerating}
      className={className}
      size={size}
    >
      {isGenerating ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Generating PDF...
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          {buttonText}
        </>
      )}
    </Button>
  );
}
