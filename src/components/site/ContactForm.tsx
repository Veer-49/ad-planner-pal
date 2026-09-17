import { useState } from "react";
import { User, Mail, Phone, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ContactFormProps {
  onSubmit?: (data: { name: string; email: string; phone: string; tool: string }) => void;
  showTitle?: boolean;
}

export function ContactForm({ onSubmit, showTitle = true }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    tool: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const message = `Hi I am ${formData.name} want to know my estimate of ${formData.tool} please provide me with the detail plan.\n\nDetail\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nTool: ${formData.tool}`;
    
    // WhatsApp API URL with phone number and encoded message
    const whatsappNumber = "919004001000";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    if (onSubmit) {
      onSubmit(formData);
    }
    // Reset form
    setFormData({ name: "", email: "", phone: "", tool: "" });
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {showTitle && (
        <>
          <div className="mb-3 text-xs font-bold uppercase text-primary">Plan with SmartAds</div>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Need a bespoke campaign plan?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Our specialists have shipped 800+ brand campaigns across India. We'll design one for yours.
          </p>
        </>
      )}
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="name"
              type="text"
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="pl-10"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="pl-10"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="pl-10"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="tool">Tool Interest *</Label>
          <Select value={formData.tool} onValueChange={(value) => setFormData({...formData, tool: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select a tool" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Budget Estimator">Budget Estimator</SelectItem>
              <SelectItem value="CTV Planner">CTV Planner</SelectItem>
              <SelectItem value="DOOH Planner">DOOH Planner</SelectItem>
              <SelectItem value="IPL Budget Estimator">IPL Budget Estimator</SelectItem>
              <SelectItem value="Influencer Planner">Influencer Planner</SelectItem>
              <SelectItem value="Newspaper Planner">Newspaper Planner</SelectItem>
              <SelectItem value="Programmatic Planner">Programmatic Planner</SelectItem>
              <SelectItem value="Radio Planner">Radio Planner</SelectItem>
              <SelectItem value="TV Planner">TV Planner</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="flex justify-center">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-smartads-red-dark hover:shadow-md transition-all"
        >
          Book consultation <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}