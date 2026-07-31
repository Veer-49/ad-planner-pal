import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tv, Play, Clock, Eye, TrendingUp, Zap } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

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
            <div className="p-4 text-white">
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
        <ToolPageShell
          name="TV Advertising Tool"
          category="TV"
          description={"Master Indian TV advertising formats with interactive visualizer and comprehensive format guide."}
          icon={Tv}
        >
          <div className="container-custom py-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Mastering Indian TV Advertising Types
              </h1>
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-6">
                Television in India, especially news genres like Aaj Tak or Republic, offers a complex ecosystem of advertising formats beyond the standard commercial. From aggressive "L-Bands" to subtle "Laptop Branding," use this interactive guide to visualize and understand every format available.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Ad Format Selector */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Tv className="h-5 w-5" />
                      Ad Format Visualizer
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Select an ad type from the list to preview how it appears on a typical Indian News Channel layout.
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {adFormats.map((format) => (
                        <Button
                          key={format.id}
                          variant={selectedAdType === format.id ? "default" : "outline"}
                          className="w-full justify-start h-auto p-3"
                          onClick={() => setSelectedAdType(format.id)}
                        >
                          <div className="text-left">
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
              <div className="lg:col-span-2">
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

                {/* Strategic Comparison */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Strategic Comparison
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <p className="text-muted-foreground">
                        Choosing the right format depends on the campaign objective. High Impact formats like L-Bands demand attention but can annoy viewers. Low Intrusiveness formats like Scrollers build recall through frequency without disrupting content.
                      </p>
                      <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-medium mb-2">Key Trade-off</h4>
                        <p className="text-sm text-muted-foreground">
                          Video Ads (FCT) offer the best storytelling but have high channel switching rates. On-screen overlays (L-Band, Aston) guarantee visibility as content continues.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Comprehensive Glossary */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Comprehensive Ad Type Glossary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {adFormats.map((format) => (
                    <div key={format.id} className="space-y-2 p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{format.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {format.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{format.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{format.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </ToolPageShell>
      </main>
      <Footer />
    </div>
  );
}
