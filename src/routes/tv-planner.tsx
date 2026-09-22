import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tv, Play, Clock, Eye, TrendingUp, Zap, ArrowRight, Users, Target, Award, Globe, Phone, Check } from "lucide-react";
import toolTvImage from "@/assets/tool-tv.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/tv-planner")({
  head: () => ({
    meta: [
      { title: "TV Advertising Tool — SmartAds Tools" },
      { name: "description", content: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide." },
      { property: "og:title", content: "TV Advertising Tool — SmartAds Tools" },
      { property: "og:description", content: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide." },
    ],
  }),
  component: Page,
});

function Page() {
  const [selectedAdType, setSelectedAdType] = useState("fct");

  const adFormats = [
    {
      id: "fct",
      name: "Video Ad (FCT)",
      category: "Standard",
      duration: "10s - 60s",
      impact: "High (Audio + Video)",
      intrusiveness: "High (Interrupts content)",
      description: "The classic commercial break. Known as Free Commercial Time (FCT). The content stops, and the video ad plays full screen with audio.",
      price: "Starting from ₹50,000 per 30s",
      visual: (
        <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center">
              <Tv className="h-16 w-16 mx-auto mb-4" />
              <p className="text-lg font-semibold">TVC</p>
              <p className="text-sm opacity-75">Full Screen Commercial</p>
              <p className="text-xs mt-2 opacity-60">(Content Paused)</p>
            </div>
          </div>
          <div className="absolute bottom-2 left-2 right-2 bg-white/10 backdrop-blur-sm rounded p-2">
            <div className="flex items-center justify-between text-white text-xs">
              <span>0:15</span>
              <div className="flex-1 mx-2 bg-white/20 rounded-full h-1">
                <div className="bg-white h-1 rounded-full w-1/3"></div>
              </div>
              <span>0:30</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "lband",
      name: "L-Band (Two-Part Overlay)",
      category: "Overlay",
      duration: "10s - 15s",
      impact: "High",
      intrusiveness: "Medium",
      description: "An L-shaped graphic that squeezes the live content. It occupies the left and bottom of the screen. Highly visible as it appears during the show.",
      price: "Starting from ₹25,000 per 10s",
      visual: (
        <div className="relative bg-slate-900 rounded-lg overflow-hidden aspect-video">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900">
            {/* Main content area */}
            <div className="p-4 text-white text-center">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-red-600 px-3 py-1 rounded text-sm font-bold">LIVE</div>
                <div className="text-sm">BREAKING NEWS</div>
              </div>
              <div className="text-xs space-y-1">
                <p>Market hits all-time high as advertising revenue surges...</p>
                <p>Sports updates: India wins series...</p>
              </div>
            </div>
          </div>
          {/* L-Band overlay */}
          <div className="absolute inset-0">
            {/* L-Band Vertical */}
            <div className="absolute left-0 top-0 bottom-6 w-1/4 bg-yellow-500 flex items-center justify-center">
              <div className="text-black font-bold text-center">
                <p className="text-lg">YOUR</p>
                <p className="text-lg">BRAND</p>
                <p className="text-sm mt-2">Special Offer</p>
              </div>
            </div>
            {/* L-Band Horizontal */}
            <div className="absolute left-0 bottom-6 right-0 h-1/4 bg-yellow-500 flex items-center justify-center">
              <div className="text-black font-bold text-lg">
                Limited Time - 50% OFF All Products!
              </div>
            </div>
          </div>
          
          {/* Breaking News Ticker */}
          <div className="absolute bottom-0 left-0 right-0 bg-red-700 h-6 flex items-center px-2 z-10">
            <span className="text-white font-bold text-xs mr-2">BREAKING:</span>
            <p className="text-white text-xs">Market hits all-time high as advertising revenue surges... Sports updates: India wins series...</p>
          </div>
        </div>
      )
    },
    {
      id: "aston",
      name: "Aston Band / Strip",
      category: "Overlay",
      duration: "10s - 20s",
      impact: "Medium",
      intrusiveness: "Medium",
      description: "A flash band that appears at the bottom of the screen (typically above the news ticker). Often animated to catch the eye.",
      price: "Starting from ₹15,000 per 10s",
      visual: (
        <div className="relative bg-slate-900 rounded-lg overflow-hidden aspect-video">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900">
            <div className="p-4 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-red-600 px-3 py-1 rounded text-sm font-bold">LIVE</div>
                <div className="text-sm">BREAKING NEWS</div>
              </div>
              <div className="text-xs space-y-1">
                <p>Market analysis shows positive trends...</p>
                <p>Weather updates for major cities...</p>
              </div>
            </div>
          </div>
          {/* Aston Band overlay */}
          <div className="absolute bottom-8 left-0 right-0 bg-gradient-to-r from-orange-500 to-red-500 h-12 flex items-center px-4">
            <p className="text-white font-bold">FLASH SALE: 50% OFF - Your Brand</p>
          </div>
          {/* News ticker */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/80 h-6 flex items-center px-2">
            <p className="text-white text-xs">Latest updates scroll across the bottom of the screen...</p>
          </div>
        </div>
      )
    },
    {
      id: "scroller",
      name: "Scroller / Ticker Ad",
      category: "Overlay",
      duration: "Continuous",
      impact: "Low",
      intrusiveness: "Low",
      description: "A strip running at the very bottom of the screen. Can be a simple text scroll or a branded strip. Offers high frequency.",
      price: "Starting from ₹10,000 per hour",
      visual: (
        <div className="relative bg-slate-900 rounded-lg overflow-hidden aspect-video">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900">
            <div className="p-4 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-red-600 px-3 py-1 rounded text-sm font-bold">LIVE</div>
                <div className="text-sm">BREAKING NEWS</div>
              </div>
              <div className="text-xs space-y-1">
                <p>Comprehensive news coverage continues...</p>
                <p>Expert analysis on current events...</p>
              </div>
            </div>
          </div>
          {/* Branded ticker */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 h-6 flex items-center px-2 overflow-hidden">
            <div className="flex items-center animate-marquee">
              <span className="text-white font-bold text-xs mr-4 whitespace-nowrap">YOUR BRAND:</span>
              <p className="text-white text-xs whitespace-nowrap">Special promotional message scrolling continuously across the screen with important information...</p>
              <span className="text-white font-bold text-xs mr-4 ml-8 whitespace-nowrap">YOUR BRAND:</span>
              <p className="text-white text-xs whitespace-nowrap">Special promotional message scrolling continuously across the screen with important information...</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "logo",
      name: "Logo Bug / Channel Identity",
      category: "Branding",
      duration: "Segment / Show",
      impact: "Low",
      intrusiveness: "Very Low",
      description: "A small brand logo placed constantly in a corner of the screen (usually top right or left) during a specific show.",
      price: "Starting from ₹20,000 per show",
      visual: (
        <div className="relative bg-slate-900 rounded-lg overflow-hidden aspect-video">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900">
            <div className="p-4 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-red-600 px-3 py-1 rounded text-sm font-bold">LIVE</div>
                <div className="text-sm">BREAKING NEWS</div>
              </div>
              <div className="text-xs space-y-1">
                <p>News content continues uninterrupted...</p>
                <p>Brand presence maintained subtly...</p>
              </div>
            </div>
          </div>
          {/* Logo Bug */}
          <div className="absolute top-4 right-4 bg-white/90 rounded p-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">LOGO</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "laptop",
      name: "Laptop / Property Branding",
      category: "Integration",
      duration: "Show Duration",
      impact: "Medium",
      intrusiveness: "Very Low",
      description: "Stickers or digital logos placed on the physical properties used by news anchors (e.g., laptops, cups, desk panels). Provides subtle, authoritative association.",
      price: "Starting from ₹30,000 per episode",
      visual: (
        <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 bg-gray-800 px-4 py-2 flex items-center justify-between">
            <div className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">NEWS CHANNEL</div>
            <div className="flex items-center space-x-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-white text-xs font-bold">LIVE</span>
            </div>
          </div>

          {/* Main content area - stylized person with laptop */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gray-700 rounded-full flex items-center justify-center">
              {/* Head */}
              <div className="absolute top-8 w-16 h-16 bg-gray-400 rounded-full"></div>
              {/* Body */}
              <div className="absolute bottom-0 w-40 h-40 bg-gray-600 rounded-t-full"></div>
              {/* Laptop/Property */}
              <div className="absolute bottom-8 w-32 h-24 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-white">
                <div className="bg-orange-500 text-white text-sm font-bold px-4 py-2 rounded">STICKER</div>
              </div>
            </div>
          </div>

          {/* Breaking news ticker */}
          <div className="absolute bottom-0 left-0 right-0 bg-red-600 text-white text-xs px-4 py-2 overflow-hidden">
            <p className="animate-marquee whitespace-nowrap">
              BREAKING: Market hits all-time high as advertising revenue surges... Sports updates: India wins series...
            </p>
          </div>
        </div>
      )
    },
    {
      id: "teleshopping",
      name: "Teleshopping / Long Form",
      category: "Long Form",
      duration: "10m - 30m",
      impact: "Medium",
      intrusiveness: "Medium",
      description: "Dedicated slots for product demonstrations, often looking like editorial content. Usually played during non-peak hours.",
      price: "Starting from ₹75,000 per 30 minutes",
      visual: (
        <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
            {/* Main content area */}
            <div className="p-4 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-red-600 px-3 py-1 rounded text-sm font-bold">BREAKING</div>
                <div className="text-sm font-bold">NEWS 24</div>
              </div>
              
              {/* Product Demo Video Area */}
              <div className="bg-gray-800 rounded-lg h-48 flex items-center justify-center mb-4 border-2 border-gray-700">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                  <p className="text-lg font-bold">Product Demo Video</p>
                </div>
              </div>
              
              {/* Product Information */}
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold mb-2">Amazing Product Name</h3>
                <p className="text-sm text-gray-300">Limited Time Offer - Don't Miss Out!</p>
              </div>
            </div>
          </div>
          
          {/* Call to Action Banner */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-red-600 to-orange-600 py-3">
            <div className="text-center">
              <p className="text-white font-bold text-lg">CALL NOW</p>
              <p className="text-white text-2xl font-bold">50% OFF</p>
            </div>
          </div>
          
          {/* News Ticker */}
          <div className="absolute top-0 left-0 right-0 bg-black/90 py-1">
            <div className="flex items-center px-2">
              <div className="bg-red-600 px-2 py-1 rounded text-xs font-bold text-white mr-3">BREAKING</div>
              <p className="text-white text-xs">Latest news updates scroll across the screen with important information...</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const selectedFormat = adFormats.find(format => format.id === selectedAdType);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="w-full py-16 md:py-24 bg-smartads-blue">
          <div className="px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h2 className="font-display text-4xl md:text-5xl tracking-tight text-foreground mb-6">
                  Master Indian TV Advertising Formats
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mb-8">
                  Television in India offers a complex ecosystem of advertising formats beyond the standard commercial. From aggressive "L-Bands" to subtle "Laptop Branding," use this interactive guide to visualize and understand every format available.
                </p>
                <Button size="lg" className="gap-2 bg-red-600 hover:bg-red-700 text-white" onClick={() => document.getElementById('tv-form')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore TV Formats <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Right Image */}
              <div className="flex justify-center">
                <img 
                  src={toolTvImage} 
                  alt="TV Advertising Tool" 
                  className="rounded-lg shadow-lg max-w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <section>
          <div className="px-4 md:px-6 lg:px-8 py-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-6">
                <h3 className="font-display text-2xl tracking-tight">Why Choose TV Advertising?</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Mass Audience Reach", desc: "Reach millions of viewers across cities, regions, and diverse audience groups.", icon: Users },
                  { title: "High Brand Visibility", desc: "Build strong brand awareness through impactful video, sound, and visual storytelling.", icon: Eye },
                  { title: "Targeted Advertising", desc: "Choose specific channels, programs, time slots, and audience segments to reach relevant viewers.", icon: Target },
                  { title: "High Impact & Recall", desc: "Combine audio and visuals to create memorable advertisements that strengthen brand recall.", icon: TrendingUp }
                ].map((item, index) => (
                  <Card key={index} className="bg-white hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="px-4 md:px-6 lg:px-8 py-8 bg-smartads-blue" id="tv-form">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-6">
                <h3 className="font-display text-2xl tracking-tight">Ad Format Visualizer</h3>
                <p className="text-muted-foreground">Select an ad type from the list to preview how it appears on a typical Indian News Channel layout</p>
              </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Ad Format Selector */}
              <div className="lg:col-span-1">
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      {adFormats.map((format) => (
                        <Button
                          key={format.id}
                          variant={selectedAdType === format.id ? "default" : "outline"}
                          className="w-full justify-center h-auto p-3"
                          onClick={() => {
                            setSelectedAdType(format.id);
                            // Scroll to preview on mobile
                            if (window.innerWidth < 1024) {
                              document.getElementById('visual-preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                        >
                          <div className="text-center">
                            <div className="font-medium">{format.name}</div>
                            <Badge variant="secondary" className="text-xs mt-1">
                              {format.category}
                            </Badge>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Visual Preview */}
              <div className="lg:col-span-2" id="visual-preview">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Play className="h-5 w-5" />
                      {selectedFormat?.name}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <Badge variant="outline">{selectedFormat?.category}</Badge>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{selectedFormat?.duration}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Visual Preview */}
                      <div className="relative">
                        {selectedFormat?.visual}
                      </div>

                      {/* Format Details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4 text-yellow-500" />
                            <span className="font-medium">Impact</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{selectedFormat?.impact}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4 text-blue-500" />
                            <span className="font-medium">Intrusiveness</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{selectedFormat?.intrusiveness}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Description</h4>
                        <p className="text-sm text-muted-foreground">
                          {selectedFormat?.description}
                          {selectedFormat?.price && (
                            <span className="block mt-2 font-semibold text-foreground">
                              {selectedFormat.price}
                            </span>
                          )}
                        </p>
                        
                        {selectedFormat?.price && (
                          <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                            <div className="flex items-start gap-2">
                              <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-xs font-bold">!</span>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                                  Please Note:
                                </p>
                                <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                                 The television advertising rates listed are indicative starting rates. Actual rates may vary based on availability, timing, and other factors.
For precise pricing, please get in touch with us — we'd love to assist you!
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic Comparison */}
        <section>
          <div className="px-4 md:px-6 lg:px-8 py-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-6">
                <h3 className="font-display text-2xl tracking-tight flex items-center justify-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Choosing the Right TV Advertising Format
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-primary/20">
                  <thead>
                    <tr className="border-b bg-primary/5">
                      <th className="text-left p-4 font-semibold">Objective</th>
                      <th className="text-left p-4 font-semibold">Recommended Format</th>
                      <th className="text-left p-4 font-semibold">Why</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Maximum Reach</td>
                      <td className="p-4">Video Ad (FCT)</td>
                      <td className="p-4">Reaches a broad TV audience with strong audio-visual impact</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Brand Awareness</td>
                      <td className="p-4">L-Band / Aston</td>
                      <td className="p-4">Keeps the brand visible while the program continues</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Product Promotion</td>
                      <td className="p-4">FCT + L-Band</td>
                      <td className="p-4">Combines storytelling with additional on-screen visibility</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Offers & Announcements</td>
                      <td className="p-4">Scroller / Ticker</td>
                      <td className="p-4">Communicates short promotional messages repeatedly</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Premium Branding</td>
                      <td className="p-4">Logo Bug / Channel Identity</td>
                      <td className="p-4">Maintains continuous brand presence during selected programming</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-medium">Detailed Product Demo</td>
                      <td className="p-4">Teleshopping / Long Form</td>
                      <td className="p-4">Provides more time to explain the product and its benefits</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Comprehensive Glossary */}
        <section>
          <div className="px-4 md:px-6 lg:px-8 py-6 bg-smartads-blue">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-6">
                <h3 className="font-display text-2xl tracking-tight">Comprehensive Ad Type Glossary</h3>
                <p className="text-muted-foreground">Master all TV advertising formats with detailed specifications and best practices</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {adFormats.map((format) => (
                  <Card key={format.id} className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold">{format.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {format.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{format.description}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{format.duration}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Want Expert Help */}
        <section>
          <div className="px-4 md:px-6 lg:px-8 py-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-6">
                <h3 className="font-display text-3xl tracking-tight mb-4">Want Expert Help?</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">Get personalized guidance from our TV advertising specialists to maximize your campaign effectiveness</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="pt-6">
                    <Award className="h-8 w-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">10+ Years Experience</h4>
                    <p className="text-sm text-muted-foreground">Our team has managed TV campaigns since the inception, understanding every nuance of the ecosystem.</p>
                  </CardContent>
                </Card>
                <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="pt-6">
                    <Target className="h-8 w-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Customized Strategy</h4>
                    <p className="text-sm text-muted-foreground">Get tailored recommendations based on your brand, budget, and campaign objectives.</p>
                  </CardContent>
                </Card>
                <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="pt-6">
                    <Globe className="h-8 w-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Direct Media Access</h4>
                    <p className="text-sm text-muted-foreground">Leverage our direct relationships with TV channels and networks across India.</p>
                  </CardContent>
                </Card>
                  <Card className="bg-white hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="pt-6">
                      <TrendingUp className="h-8 w-8 text-primary mb-4" />
                      <h4 className="font-semibold mb-2">Negotiated Rates</h4>
                      <p className="text-sm text-muted-foreground">Access volume discounts and preferential rates that individual advertisers can't secure.</p>
                    </CardContent>
                  </Card>
              </div>

              <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-4">What You'll Get:</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm">Comprehensive media plan with optimal mix</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm">Competitive rate negotiations</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm">Creative strategy recommendations</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm">Real-time campaign monitoring</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm">Performance optimization throughout campaign</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-white rounded-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm">Post-campaign analysis and insights</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center items-center text-center p-6 bg-white rounded-sm">
                      <Phone className="h-12 w-12 text-primary mb-4" />
                      <h4 className="font-semibold mb-2">Expert Consultation</h4>
                      <p className="text-sm text-muted-foreground mb-4">Get personalized guidance from our specialists</p>
                      <Button asChild size="lg" className="w-full">
                        <a href="tel:9004001000">
                          <Phone className="h-4 w-4 mr-2" />
                          Call 9004001000
                        </a>
                      </Button>
                      <p className="text-xs text-muted-foreground mt-3">Available 24/7 for immediate assistance</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
