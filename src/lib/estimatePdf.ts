import jsPDF from 'jspdf';
import html2canvas from 'html2canvas-pro';

export interface EstimateData {
  name: string;
  email: string;
  phone: string;
  company: string;
  mediaTypes?: string[];
  budget?: number;
  weeklyDuration?: number;
  monthlyDuration?: number;
  locations?: string[];
  brandStage?: string;
  objective?: string;
  targetReach?: number;
  ageGroup?: string;
  budgetAllocation?: Array<{
    media: string;
    allocation: number;
    estimatedReach: number;
    costPerThousand: number;
    roi: number;
    suggestedSpend: number;
    campaignFocus: string;
  }>;
  budgetRanges?: Array<{
    description: string;
    totalDescription?: string;
  }>;
  // For Newspaper Planner
  publisher?: string;
  newspaperType?: string;
  adType?: string;
  adFormat?: string;
  placement?: string;
  colorPreference?: string;
  category?: string;
  frequency?: string;
  addons?: string[];
  language?: string;
  finalCost?: number;
  estimatedReach?: number;
  costPerThousand?: number;
  // For Radio Planner
  radioStation?: string;
  slots?: number;
  duration?: string;
  audience?: string;
  // For CTV Planner
  platforms?: string[];
  targetCities?: string[];
  ageGroupCTV?: string;
  gender?: string;
  // For DOOH Planner
  venueType?: string;
  screenType?: string;
  screenSize?: string;
  // For Programmatic Planner
  selectedChannels?: string[];
  location?: string;
  interests?: string[];
  contextualKeywords?: string;
  audienceSegments?: string[];
  // For IPL Planner
  matchType?: string;
  team?: string;
  // Additional tool-specific data
  toolType?: string;
  additionalData?: Record<string, any>;
}

export async function generateEstimatePdf(data: EstimateData): Promise<void> {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let yPosition = margin;

  // Helper function to add text with word wrap
  const addText = (text: string, x: number, y: number, fontSize: number = 10, isBold: boolean = false) => {
    pdf.setFontSize(fontSize);
    if (isBold) {
      pdf.setFont('helvetica', 'bold');
    } else {
      pdf.setFont('helvetica', 'normal');
    }
    const lines = pdf.splitTextToSize(text, contentWidth);
    pdf.text(lines, x, y);
    return y + (lines.length * fontSize * 0.5) + 2;
  };

  // Helper function to add section header
  const addSectionHeader = (text: string, y: number) => {
    pdf.setFillColor(220, 38, 38); // Red color
    pdf.rect(margin, y, contentWidth, 8, 'F');
    pdf.setTextColor(255, 255, 255);
    y = addText(text, margin + 5, y + 6, 12, true);
    pdf.setTextColor(0, 0, 0);
    return y + 5;
  };

  // Helper function to check if we need a new page
  const checkNewPage = (y: number, requiredSpace: number = 60) => {
    if (y > pageHeight - requiredSpace) {
      pdf.addPage();
      return margin;
    }
    return y;
  };

  // Add logo
  try {
    const logoPath = '/smartadslogo.webp';
    pdf.addImage(logoPath, 'WEBP', margin, yPosition, 40, 20);
    yPosition += 30;
  } catch (error) {
    console.warn('Could not load logo:', error);
  }

  // Title based on tool type
  const toolTitle = data.toolType ? `${data.toolType.charAt(0).toUpperCase() + data.toolType.slice(1)} Estimate` : 'SmartAds Media Estimate';
  yPosition = addText(toolTitle, margin, yPosition, 20, true);
  yPosition = addText(`Generated on ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}`, margin, yPosition, 10);
  yPosition += 10;

  // Contact Information Section
  yPosition = addSectionHeader('Contact Information', yPosition);
  yPosition = addText(`Name: ${data.name}`, margin, yPosition, 10);
  yPosition = addText(`Email: ${data.email}`, margin, yPosition, 10);
  yPosition = addText(`Phone: +91 ${data.phone}`, margin, yPosition, 10);
  if (data.company) {
    yPosition = addText(`Company: ${data.company}`, margin, yPosition, 10);
  }
  yPosition += 10;

  // Tool-specific sections
  if (data.toolType === 'newspaper') {
    yPosition = addNewspaperSection(pdf, data, margin, contentWidth, yPosition, pageHeight, addText, addSectionHeader, checkNewPage);
  } else if (data.toolType === 'radio') {
    yPosition = addRadioSection(pdf, data, margin, contentWidth, yPosition, pageHeight, addText, addSectionHeader, checkNewPage);
  } else if (data.toolType === 'ctv') {
    yPosition = addCTVSection(pdf, data, margin, contentWidth, yPosition, pageHeight, addText, addSectionHeader, checkNewPage);
  } else if (data.toolType === 'dooh') {
    yPosition = addDOOHSection(pdf, data, margin, contentWidth, yPosition, pageHeight, addText, addSectionHeader, checkNewPage);
  } else if (data.toolType === 'programmatic') {
    yPosition = addProgrammaticSection(pdf, data, margin, contentWidth, yPosition, pageHeight, addText, addSectionHeader, checkNewPage);
  } else if (data.toolType === 'budget') {
    yPosition = addBudgetSection(pdf, data, margin, contentWidth, yPosition, pageHeight, addText, addSectionHeader, checkNewPage);
  } else {
    // Generic section for unknown tool types
    yPosition = addGenericSection(pdf, data, margin, contentWidth, yPosition, pageHeight, addText, addSectionHeader, checkNewPage);
  }

  // Important Notes
  yPosition = checkNewPage(yPosition, 60);
  yPosition = addSectionHeader('Important Notes', yPosition);
  const notes = [
    'This estimate is based on current market rates and industry benchmarks.',
    'Actual costs may vary based on specific requirements, timing, and negotiations.',
    'For precise pricing and a customized media plan, please consult with our media planning team.',
    'Contact SmartAds at 9004001000 for expert guidance and negotiated rates.'
  ];

  notes.forEach(note => {
    yPosition = addText(`• ${note}`, margin, yPosition, 9);
  });

  // Footer
  const footerY = pageHeight - 15;
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(128, 128, 128);
  pdf.text('SmartAds Media Toolkit - Estimate', margin, footerY);
  pdf.text('Generated with AI-powered planning', margin, footerY + 5);
  pdf.setTextColor(0, 0, 0);

  // Save the PDF
  const fileName = `SmartAds_${data.toolType || 'Estimate'}_${data.name.replace(/\s+/g, '_')}_${Date.now()}.pdf`;
  pdf.save(fileName);
}

// Tool-specific section generators
function addNewspaperSection(pdf: any, data: EstimateData, margin: number, contentWidth: number, yPosition: number, pageHeight: number, addText: any, addSectionHeader: any, checkNewPage: any): number {
  yPosition = addSectionHeader('Newspaper Advertising Details', yPosition);
  yPosition = addText(`Publisher: ${data.publisher || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Language: ${data.language || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Newspaper Type: ${data.newspaperType || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Ad Type: ${data.adType || 'N/A'}`, margin, yPosition, 10);
  if (data.adFormat) {
    yPosition = addText(`Ad Format: ${data.adFormat}`, margin, yPosition, 10);
  }
  if (data.placement) {
    yPosition = addText(`Placement: ${data.placement}`, margin, yPosition, 10);
  }
  if (data.colorPreference) {
    yPosition = addText(`Color Preference: ${data.colorPreference}`, margin, yPosition, 10);
  }
  if (data.category) {
    yPosition = addText(`Category: ${data.category}`, margin, yPosition, 10);
  }
  if (data.frequency) {
    yPosition = addText(`Frequency: ${data.frequency}`, margin, yPosition, 10);
  }
  if (data.addons && data.addons.length > 0) {
    yPosition = addText(`Add-ons: ${data.addons.join(', ')}`, margin, yPosition, 10);
  }
  yPosition += 10;

  if (data.finalCost) {
    yPosition = checkNewPage(yPosition, 40);
    yPosition = addSectionHeader('Cost Estimate', yPosition);
    yPosition = addText(`Total Cost: ₹${data.finalCost.toLocaleString('en-IN')}`, margin, yPosition, 12, true);
    if (data.estimatedReach) {
      yPosition = addText(`Estimated Reach: ${data.estimatedReach.toLocaleString('en-IN')}`, margin, yPosition, 10);
    }
    if (data.costPerThousand) {
      yPosition = addText(`Cost Per Thousand (CPT): ₹${data.costPerThousand.toLocaleString('en-IN')}`, margin, yPosition, 10);
    }
    yPosition += 10;
  }

  return yPosition;
}

function addRadioSection(pdf: any, data: EstimateData, margin: number, contentWidth: number, yPosition: number, pageHeight: number, addText: any, addSectionHeader: any, checkNewPage: any): number {
  yPosition = addSectionHeader('Radio Advertising Details', yPosition);
  yPosition = addText(`City: ${data.location || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Radio Station: ${data.radioStation || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Duration: ${data.duration || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Slots Per Day: ${data.slots || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Target Audience: ${data.audience || 'N/A'}`, margin, yPosition, 10);
  yPosition += 10;

  if (data.budget) {
    yPosition = checkNewPage(yPosition, 40);
    yPosition = addSectionHeader('Cost Estimate', yPosition);
    yPosition = addText(`Budget: ₹${data.budget.toLocaleString('en-IN')}`, margin, yPosition, 12, true);
    yPosition += 10;
  }

  return yPosition;
}

function addCTVSection(pdf: any, data: EstimateData, margin: number, contentWidth: number, yPosition: number, pageHeight: number, addText: any, addSectionHeader: any, checkNewPage: any): number {
  yPosition = addSectionHeader('CTV Advertising Details', yPosition);
  if (data.targetCities && data.targetCities.length > 0) {
    yPosition = addText(`Target Cities: ${data.targetCities.join(', ')}`, margin, yPosition, 10);
  }
  if (data.platforms && data.platforms.length > 0) {
    yPosition = addText(`Platforms: ${data.platforms.join(', ')}`, margin, yPosition, 10);
  }
  yPosition = addText(`Duration: ${data.duration || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Age Group: ${data.ageGroupCTV || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Gender: ${data.gender || 'N/A'}`, margin, yPosition, 10);
  yPosition += 10;

  if (data.budget) {
    yPosition = checkNewPage(yPosition, 40);
    yPosition = addSectionHeader('Cost Estimate', yPosition);
    yPosition = addText(`Budget: ₹${data.budget.toLocaleString('en-IN')}`, margin, yPosition, 12, true);
    yPosition += 10;
  }

  return yPosition;
}

function addDOOHSection(pdf: any, data: EstimateData, margin: number, contentWidth: number, yPosition: number, pageHeight: number, addText: any, addSectionHeader: any, checkNewPage: any): number {
  yPosition = addSectionHeader('DOOH Advertising Details', yPosition);
  if (data.locations && data.locations.length > 0) {
    yPosition = addText(`Cities: ${data.locations.join(', ')}`, margin, yPosition, 10);
  }
  yPosition = addText(`Venue Type: ${data.venueType || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Screen Type: ${data.screenType || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Screen Size: ${data.screenSize || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Duration: ${data.duration || 'N/A'}`, margin, yPosition, 10);
  yPosition += 10;

  if (data.budget) {
    yPosition = checkNewPage(yPosition, 40);
    yPosition = addSectionHeader('Cost Estimate', yPosition);
    yPosition = addText(`Budget: ₹${data.budget.toLocaleString('en-IN')}`, margin, yPosition, 12, true);
    yPosition += 10;
  }

  return yPosition;
}

function addProgrammaticSection(pdf: any, data: EstimateData, margin: number, contentWidth: number, yPosition: number, pageHeight: number, addText: any, addSectionHeader: any, checkNewPage: any): number {
  yPosition = addSectionHeader('Programmatic Advertising Details', yPosition);
  yPosition = addText(`Location: ${data.location || 'N/A'}`, margin, yPosition, 10);
  if (data.selectedChannels && data.selectedChannels.length > 0) {
    yPosition = addText(`Channels: ${data.selectedChannels.join(', ')}`, margin, yPosition, 10);
  }
  yPosition = addText(`Duration: ${data.duration || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Age Group: ${data.ageGroup || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Gender: ${data.gender || 'N/A'}`, margin, yPosition, 10);
  if (data.interests && data.interests.length > 0) {
    yPosition = addText(`Interests: ${data.interests.join(', ')}`, margin, yPosition, 10);
  }
  if (data.contextualKeywords) {
    yPosition = addText(`Contextual Keywords: ${data.contextualKeywords}`, margin, yPosition, 10);
  }
  if (data.audienceSegments && data.audienceSegments.length > 0) {
    yPosition = addText(`Audience Segments: ${data.audienceSegments.join(', ')}`, margin, yPosition, 10);
  }
  yPosition += 10;

  if (data.budget) {
    yPosition = checkNewPage(yPosition, 40);
    yPosition = addSectionHeader('Cost Estimate', yPosition);
    yPosition = addText(`Budget: ₹${data.budget.toLocaleString('en-IN')}`, margin, yPosition, 12, true);
    yPosition += 10;
  }

  return yPosition;
}

function addBudgetSection(pdf: any, data: EstimateData, margin: number, contentWidth: number, yPosition: number, pageHeight: number, addText: any, addSectionHeader: any, checkNewPage: any): number {
  yPosition = addSectionHeader('Campaign Details', yPosition);
  yPosition = addText(`Total Budget: ₹${data.budget?.toLocaleString('en-IN') || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Brand Stage: ${data.brandStage || 'N/A'}`, margin, yPosition, 10);
  yPosition = addText(`Campaign Objective: ${data.objective || 'N/A'}`, margin, yPosition, 10);
  if (data.targetReach) {
    yPosition = addText(`Target Reach: ${data.targetReach.toLocaleString('en-IN')}`, margin, yPosition, 10);
  }
  yPosition = addText(`Age Group: ${data.ageGroup === 'all' ? 'All Ages' : data.ageGroup || 'N/A'}`, margin, yPosition, 10);
  yPosition += 10;

  // Media Types and Duration
  yPosition = addSectionHeader('Media Channels', yPosition);
  if (data.mediaTypes && data.mediaTypes.length > 0) {
    yPosition = addText(`Selected Media Types: ${data.mediaTypes.map(m => m.charAt(0).toUpperCase() + m.slice(1)).join(', ')}`, margin, yPosition, 10);
  }
  
  const hasWeekly = data.mediaTypes?.some(m => ['digital', 'tv', 'print'].includes(m));
  const hasMonthly = data.mediaTypes?.some(m => ['radio', 'ooh', 'cinema', 'airport'].includes(m));
  
  if (hasWeekly && data.weeklyDuration) {
    yPosition = addText(`Weekly Duration: ${data.weeklyDuration} week${data.weeklyDuration > 1 ? 's' : ''}`, margin, yPosition, 10);
  }
  if (hasMonthly && data.monthlyDuration) {
    yPosition = addText(`Monthly Duration: ${data.monthlyDuration} month${data.monthlyDuration > 1 ? 's' : ''}`, margin, yPosition, 10);
  }
  yPosition += 10;

  // Locations
  if (data.locations && data.locations.length > 0) {
    yPosition = addSectionHeader('Target Locations', yPosition);
    yPosition = addText(data.locations.join(', '), margin, yPosition, 10);
    yPosition += 10;
  }

  // Budget Allocation Details
  if (data.budgetAllocation && data.budgetAllocation.length > 0) {
    yPosition = addSectionHeader('Budget Allocation', yPosition);

    data.budgetAllocation.forEach((item, index) => {
      yPosition = checkNewPage(yPosition, 60);

      // Media type header
      pdf.setFillColor(59, 130, 246); // Blue color
      pdf.rect(margin, yPosition, contentWidth, 6, 'F');
      pdf.setTextColor(255, 255, 255);
      yPosition = addText(`${item.media.charAt(0).toUpperCase() + item.media.slice(1)}`, margin + 3, yPosition + 5, 11, true);
      pdf.setTextColor(0, 0, 0);

      // Details
      yPosition = addText(`Campaign Focus: ${item.campaignFocus}`, margin, yPosition, 9);
      yPosition = addText(`Allocation: ${item.allocation}%`, margin, yPosition, 9);
      yPosition = addText(`Suggested Spend: ₹${item.suggestedSpend.toLocaleString('en-IN')}`, margin, yPosition, 9);
      yPosition = addText(`Estimated Reach: ${item.estimatedReach.toLocaleString('en-IN')}`, margin, yPosition, 9);
      yPosition = addText(`CPM: ₹${item.costPerThousand.toLocaleString('en-IN')}`, margin, yPosition, 9);
      yPosition = addText(`ROI: ${item.roi}x`, margin, yPosition, 9);

      // Add budget range description if available
      const rangeData = data.budgetRanges?.[index];
      if (rangeData?.description) {
        yPosition = addText(`Estimated Cost: ${rangeData.description}`, margin, yPosition, 9);
      }

      yPosition += 8;
    });

    // Total Budget Summary
    yPosition = checkNewPage(yPosition, 40);
    yPosition = addSectionHeader('Total Budget Summary', yPosition);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Total: ₹${data.budget?.toLocaleString('en-IN')}`, margin, yPosition);
    yPosition += 15;
  }

  return yPosition;
}

function addGenericSection(pdf: any, data: EstimateData, margin: number, contentWidth: number, yPosition: number, pageHeight: number, addText: any, addSectionHeader: any, checkNewPage: any): number {
  yPosition = addSectionHeader('Campaign Details', yPosition);
  
  // Add any available data fields
  if (data.budget) {
    yPosition = addText(`Budget: ₹${data.budget.toLocaleString('en-IN')}`, margin, yPosition, 10);
  }
  if (data.locations && data.locations.length > 0) {
    yPosition = addText(`Locations: ${data.locations.join(', ')}`, margin, yPosition, 10);
  }
  if (data.duration) {
    yPosition = addText(`Duration: ${data.duration}`, margin, yPosition, 10);
  }
  if (data.objective) {
    yPosition = addText(`Objective: ${data.objective}`, margin, yPosition, 10);
  }
  
  // Add any additional data
  if (data.additionalData) {
    Object.entries(data.additionalData).forEach(([key, value]) => {
      yPosition = addText(`${key}: ${value}`, margin, yPosition, 10);
    });
  }
  
  yPosition += 10;
  return yPosition;
}

export async function generateEstimatePdfFromElement(elementId: string, fileName: string): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  
  const imgWidth = pageWidth - 40;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  
  let heightLeft = imgHeight;
  let position = 20;

  pdf.addImage(imgData, 'PNG', 20, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 20, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(fileName);
}
