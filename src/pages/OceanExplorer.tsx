import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Globe2, Clock, TrendingUp, TrendingDown, Factory, Ship, Trash2, Droplets, Fish, AlertTriangle, CheckCircle2, XCircle, Waves, Navigation2 } from 'lucide-react';

const OceanExplorer = () => {
  // Timeline & Future Simulator State
  const [selectedYear, setSelectedYear] = useState(2025);
  const [recyclingRate, setRecyclingRate] = useState(50);
  const [plasticUsage, setPlasticUsage] = useState(50);
  const [cleanupEffort, setCleanupEffort] = useState(50);

  // Plastic Origins Explorer State
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  // Ocean Currents State
  const [selectedCurrent, setSelectedCurrent] = useState<string | null>('pacific-gyre');
  const [showCurrentFlow, setShowCurrentFlow] = useState(true);

  // Timeline events
  const timelineEvents = [
    { year: 1950, title: 'Plastic Revolution Begins', description: 'Mass production of plastic materials starts globally', type: 'negative' },
    { year: 1972, title: 'First Ocean Plastic Discovery', description: 'Scientists document plastic debris in the Atlantic Ocean', type: 'alert' },
    { year: 1997, title: 'Great Pacific Garbage Patch Found', description: 'Charles Moore discovers the massive garbage patch', type: 'negative' },
    { year: 2002, title: 'Bangladesh Bans Plastic Bags', description: 'First country to ban thin plastic bags nationwide', type: 'positive' },
    { year: 2015, title: 'UN Sustainable Development Goals', description: 'Goal 14: Life Below Water adopted globally', type: 'positive' },
    { year: 2018, title: 'Ocean Cleanup Project Launches', description: 'First large-scale ocean plastic removal system deployed', type: 'positive' },
    { year: 2021, title: '100+ Countries Commit to Reduction', description: 'Global pledge to reduce plastic pollution by 2030', type: 'positive' },
    { year: 2025, title: 'Present Day', description: 'Ongoing battle against ocean plastic pollution', type: 'current' },
  ];

  // Plastic items data
  const plasticItems = [
    {
      id: 'bottle',
      name: 'Plastic Bottle',
      icon: '🍾',
      origin: 'China, USA, Germany',
      material: 'PET (Polyethylene Terephthalate)',
      manufacturing: 'Petroleum refinement → Polymerization → Blow molding',
      oceanPath: 'Littering → Storm drains → Rivers → Ocean currents',
      decompositionTime: '450 years',
      microplastics: 'Breaks into 1000+ microplastic particles',
      annualProduction: '500 billion bottles',
      stats: { recycled: '9%', landfill: '79%', ocean: '12%' }
    },
    {
      id: 'bag',
      name: 'Plastic Bag',
      icon: '🛍️',
      origin: 'China, India, USA',
      material: 'LDPE (Low-Density Polyethylene)',
      manufacturing: 'Petroleum/natural gas → Film extrusion → Heat sealing',
      oceanPath: 'Wind dispersal → Coastal areas → Ocean surface',
      decompositionTime: '20-1000 years',
      microplastics: 'Photodegrades into microplastic fragments',
      annualProduction: '5 trillion bags',
      stats: { recycled: '1%', landfill: '91%', ocean: '8%' }
    },
    {
      id: 'straw',
      name: 'Plastic Straw',
      icon: '🥤',
      origin: 'China, USA, Thailand',
      material: 'PP (Polypropylene)',
      manufacturing: 'Petroleum → Polymerization → Injection molding',
      oceanPath: 'Direct littering → Beaches → Wave action → Open ocean',
      decompositionTime: '200 years',
      microplastics: 'Fragments into tiny pieces consumed by marine life',
      annualProduction: '8.3 billion straws daily',
      stats: { recycled: '<1%', landfill: '85%', ocean: '15%' }
    },
    {
      id: 'container',
      name: 'Food Container',
      icon: '📦',
      origin: 'Global (Asia dominates)',
      material: 'PS (Polystyrene / Styrofoam)',
      manufacturing: 'Styrene monomer → Polymerization → Foam expansion',
      oceanPath: 'Improper disposal → Waterways → Coastal pollution',
      decompositionTime: '500+ years',
      microplastics: 'Never fully decomposes; becomes microbeads',
      annualProduction: '14 million tons',
      stats: { recycled: '1%', landfill: '86%', ocean: '13%' }
    },
    {
      id: 'fishingnet',
      name: 'Fishing Net',
      icon: '🎣',
      origin: 'Norway, Japan, China',
      material: 'Nylon, PE (Polyethylene)',
      manufacturing: 'Polymer extrusion → Net weaving',
      oceanPath: 'Abandoned at sea (ghost nets) → Drift for decades',
      decompositionTime: '600+ years',
      microplastics: 'Slowly shreds into fibers; traps marine life',
      annualProduction: '640,000 tons lost annually',
      stats: { recycled: '0%', landfill: '0%', ocean: '100%' }
    },
    {
      id: 'microbead',
      name: 'Microbeads',
      icon: '🧴',
      origin: 'Global cosmetics industry',
      material: 'PE, PP (Polyethylene, Polypropylene)',
      manufacturing: 'Added to cosmetics, toothpaste, exfoliants',
      oceanPath: 'Drains → Sewage systems → Water treatment (too small to filter) → Ocean',
      decompositionTime: 'Never (already microplastic)',
      microplastics: 'Directly consumed by plankton and small fish',
      annualProduction: '8 trillion per day (before bans)',
      stats: { recycled: '0%', landfill: '0%', ocean: '100%' }
    },
  ];

  // Ocean Currents Data
  const oceanCurrents = [
    {
      id: 'pacific-gyre',
      name: 'North Pacific Gyre',
      icon: '🌀',
      description: 'The largest ocean gyre, home to the Great Pacific Garbage Patch',
      direction: 'Clockwise',
      speed: '0.1-0.3 m/s',
      plasticAccumulation: '80,000 tons',
      area: '1.6 million km²',
      formation: 'Trade winds and westerlies create a circular current pattern',
      impact: 'Traps floating plastic debris in a concentrated area, affecting 700+ marine species',
      pathCoordinates: [
        { lat: 35, lng: -140, label: 'Center (Garbage Patch)' },
        { lat: 45, lng: -170, label: 'North Pacific Current' },
        { lat: 50, lng: 170, label: 'Alaska Current' },
        { lat: 35, lng: 140, label: 'Kuroshio Current' },
        { lat: 15, lng: 120, label: 'North Equatorial Current' },
        { lat: 10, lng: -110, label: 'California Current' },
      ],
      plasticSources: ['Asia (60%)', 'North America (25%)', 'South America (15%)']
    },
    {
      id: 'atlantic-gyre',
      name: 'North Atlantic Gyre',
      icon: '🔄',
      description: 'Second-largest accumulation zone in the Atlantic Ocean',
      direction: 'Clockwise',
      speed: '0.2-0.5 m/s',
      plasticAccumulation: '20,000 tons',
      area: '800,000 km²',
      formation: 'Gulf Stream and trade winds drive circulation',
      impact: 'High microplastic concentration affects European and American coastlines',
      pathCoordinates: [
        { lat: 30, lng: -40, label: 'Center' },
        { lat: 40, lng: -70, label: 'Gulf Stream' },
        { lat: 50, lng: -30, label: 'North Atlantic Current' },
        { lat: 40, lng: -10, label: 'Canary Current' },
        { lat: 20, lng: -20, label: 'North Equatorial Current' },
      ],
      plasticSources: ['Europe (40%)', 'North America (35%)', 'Africa (25%)']
    },
    {
      id: 'indian-gyre',
      name: 'Indian Ocean Gyre',
      icon: '🌊',
      description: 'Growing plastic accumulation zone in the Indian Ocean',
      direction: 'Counter-clockwise',
      speed: '0.15-0.25 m/s',
      plasticAccumulation: '15,000 tons',
      area: '600,000 km²',
      formation: 'Monsoon winds and equatorial currents create unique patterns',
      impact: 'Threatens biodiversity hotspots around Indonesia and East Africa',
      pathCoordinates: [
        { lat: -10, lng: 80, label: 'Center' },
        { lat: 5, lng: 60, label: 'Equatorial Current' },
        { lat: -15, lng: 50, label: 'Agulhas Current' },
        { lat: -30, lng: 90, label: 'West Australian Current' },
        { lat: -20, lng: 110, label: 'South Equatorial Current' },
      ],
      plasticSources: ['Asia (70%)', 'Africa (20%)', 'Australia (10%)']
    },
  ];

  // Calculate future projection
  const calculateFutureWaste = (year: number) => {
    const yearDiff = year - 2025;
    const baseWaste = 8; // 8M tons currently
    
    // Factor in user inputs
    const recyclingFactor = 1 - (recyclingRate / 100) * 0.3;
    const usageFactor = 1 + (plasticUsage - 50) / 100;
    const cleanupFactor = 1 - (cleanupEffort / 100) * 0.2;
    
    const growthRate = 0.03 * usageFactor * recyclingFactor * cleanupFactor;
    const projection = baseWaste * Math.pow(1 + growthRate, yearDiff);
    
    return Math.max(0, projection);
  };

  const getProjectionStatus = () => {
    const waste2040 = calculateFutureWaste(2040);
    if (waste2040 < 5) return { label: 'Excellent', color: 'text-green-500', icon: CheckCircle2 };
    if (waste2040 < 10) return { label: 'Good Progress', color: 'text-blue-500', icon: TrendingDown };
    if (waste2040 < 15) return { label: 'Concerning', color: 'text-yellow-500', icon: AlertTriangle };
    return { label: 'Critical', color: 'text-red-500', icon: XCircle };
  };

  const selectedItemData = plasticItems.find(item => item.id === selectedItem);
  const selectedCurrentData = oceanCurrents.find(current => current.id === selectedCurrent);
  const status = getProjectionStatus();
  const StatusIcon = status.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600">
              <Globe2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Ocean Explorer</h1>
              <p className="text-muted-foreground mt-1">Journey through time and trace plastic's path to our oceans</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="timeline" className="space-y-8">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3">
            <TabsTrigger value="timeline" className="gap-2">
              <Clock className="w-4 h-4" />
              Timeline & Simulator
            </TabsTrigger>
            <TabsTrigger value="currents" className="gap-2">
              <Waves className="w-4 h-4" />
              Ocean Currents
            </TabsTrigger>
            <TabsTrigger value="origins" className="gap-2">
              <Factory className="w-4 h-4" />
              Plastic Origins
            </TabsTrigger>
          </TabsList>

          {/* Timeline & Future Simulator */}
          <TabsContent value="timeline" className="space-y-8">
            {/* Timeline Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Ocean Plastic Timeline
                </CardTitle>
                <CardDescription>
                  Major events in the history of ocean plastic pollution
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-500 via-yellow-500 to-green-500" />
                  
                  {/* Timeline events */}
                  <div className="space-y-8">
                    {timelineEvents.map((event, index) => (
                      <div key={event.year} className="relative flex gap-6 items-start group">
                        {/* Year marker */}
                        <div className={`flex-shrink-0 w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-sm z-10 transition-all ${
                          event.type === 'positive' ? 'bg-green-500 border-green-200 text-white' :
                          event.type === 'negative' ? 'bg-red-500 border-red-200 text-white' :
                          event.type === 'current' ? 'bg-blue-600 border-blue-200 text-white animate-pulse' :
                          'bg-yellow-500 border-yellow-200 text-white'
                        } group-hover:scale-110`}>
                          {event.year}
                        </div>
                        
                        {/* Event content */}
                        <div className="flex-1 pb-8">
                          <Card className="group-hover:shadow-lg transition-all">
                            <CardContent className="pt-6">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                                  <p className="text-muted-foreground text-sm">{event.description}</p>
                                </div>
                                <Badge variant={
                                  event.type === 'positive' ? 'default' :
                                  event.type === 'negative' ? 'destructive' :
                                  event.type === 'current' ? 'secondary' : 'outline'
                                }>
                                  {event.type === 'current' ? 'Now' : event.type}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Future Simulator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Future Simulator
                </CardTitle>
                <CardDescription>
                  Adjust parameters to see how our actions shape the ocean's future
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Controls */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Recycling Rate</label>
                      <span className="text-sm text-muted-foreground">{recyclingRate}%</span>
                    </div>
                    <Slider
                      value={[recyclingRate]}
                      onValueChange={(value) => setRecyclingRate(value[0])}
                      max={100}
                      step={1}
                      className="cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Plastic Usage</label>
                      <span className="text-sm text-muted-foreground">{plasticUsage}%</span>
                    </div>
                    <Slider
                      value={[plasticUsage]}
                      onValueChange={(value) => setPlasticUsage(value[0])}
                      max={100}
                      step={1}
                      className="cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Cleanup Effort</label>
                      <span className="text-sm text-muted-foreground">{cleanupEffort}%</span>
                    </div>
                    <Slider
                      value={[cleanupEffort]}
                      onValueChange={(value) => setCleanupEffort(value[0])}
                      max={100}
                      step={1}
                      className="cursor-pointer"
                    />
                  </div>
                </div>

                {/* Projection Display */}
                <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-2">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold">2040 Projection</h3>
                      <p className="text-sm text-muted-foreground">Based on current parameters</p>
                    </div>
                    <div className={`flex items-center gap-2 ${status.color}`}>
                      <StatusIcon className="w-6 h-6" />
                      <span className="font-bold">{status.label}</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 rounded-lg bg-background/50">
                      <div className="text-3xl font-bold text-muted-foreground mb-1">
                        8M
                      </div>
                      <div className="text-xs text-muted-foreground">2025 (Current)</div>
                    </div>

                    <div className="text-center p-4 rounded-lg bg-background/50">
                      <div className="text-3xl font-bold text-primary mb-1">
                        {calculateFutureWaste(2030).toFixed(1)}M
                      </div>
                      <div className="text-xs text-muted-foreground">2030 Projection</div>
                    </div>

                    <div className="text-center p-4 rounded-lg bg-background/50">
                      <div className={`text-3xl font-bold mb-1 ${status.color}`}>
                        {calculateFutureWaste(2040).toFixed(1)}M
                      </div>
                      <div className="text-xs text-muted-foreground">2040 Projection</div>
                    </div>
                  </div>

                  {/* Visual Bar Chart */}
                  <div className="mt-6 space-y-3">
                    {[2025, 2030, 2035, 2040].map(year => {
                      const waste = year === 2025 ? 8 : calculateFutureWaste(year);
                      const percentage = Math.min((waste / 20) * 100, 100);
                      return (
                        <div key={year} className="space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{year}</span>
                            <span>{waste.toFixed(1)}M tons</span>
                          </div>
                          <div className="h-3 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Impact Messages */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="bg-green-500/10 border-green-500/20">
                    <CardContent className="pt-6">
                      <div className="flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold mb-1">Best Case Scenario</h4>
                          <p className="text-sm text-muted-foreground">
                            With 90%+ recycling and 70%+ cleanup, we could reduce ocean plastic by 60% by 2040
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-red-500/10 border-red-500/20">
                    <CardContent className="pt-6">
                      <div className="flex gap-3">
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold mb-1">Worst Case Scenario</h4>
                          <p className="text-sm text-muted-foreground">
                            Without action, ocean plastic could triple to 25M+ tons by 2040
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ocean Currents Visualization */}
          <TabsContent value="currents" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Waves className="w-5 h-5" />
                  Major Ocean Currents & Plastic Transport
                </CardTitle>
                <CardDescription>
                  Explore how ocean currents create massive garbage patches by trapping floating debris
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Current Selection */}
                <div className="grid md:grid-cols-3 gap-4">
                  {oceanCurrents.map(current => (
                    <Button
                      key={current.id}
                      variant={selectedCurrent === current.id ? 'default' : 'outline'}
                      className="h-auto flex-col gap-3 py-6 hover:scale-105 transition-all"
                      onClick={() => setSelectedCurrent(current.id)}
                    >
                      <span className="text-4xl">{current.icon}</span>
                      <span className="text-sm text-center font-semibold">{current.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {current.plasticAccumulation}
                      </Badge>
                    </Button>
                  ))}
                </div>

                {/* Selected Current Details */}
                {selectedCurrentData && (
                  <div className="space-y-6 animate-fade-in">
                    {/* Header */}
                    <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-2">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <span className="text-6xl">{selectedCurrentData.icon}</span>
                          <div>
                            <h2 className="text-3xl font-bold">{selectedCurrentData.name}</h2>
                            <p className="text-muted-foreground mt-1">{selectedCurrentData.description}</p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowCurrentFlow(!showCurrentFlow)}
                        >
                          {showCurrentFlow ? 'Hide' : 'Show'} Flow
                        </Button>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mt-6">
                        <div className="text-center p-3 rounded-lg bg-background/50">
                          <div className="text-2xl font-bold text-primary">{selectedCurrentData.direction}</div>
                          <div className="text-xs text-muted-foreground mt-1">Direction</div>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-background/50">
                          <div className="text-2xl font-bold text-accent">{selectedCurrentData.speed}</div>
                          <div className="text-xs text-muted-foreground mt-1">Speed</div>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-background/50">
                          <div className="text-2xl font-bold text-destructive">{selectedCurrentData.plasticAccumulation}</div>
                          <div className="text-xs text-muted-foreground mt-1">Plastic</div>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-background/50">
                          <div className="text-2xl font-bold text-secondary">{selectedCurrentData.area}</div>
                          <div className="text-xs text-muted-foreground mt-1">Area</div>
                        </div>
                      </div>
                    </div>

                    {/* Current Flow Visualization */}
                    {showCurrentFlow && (
                      <Card className="overflow-hidden animate-fade-in">
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <Navigation2 className="w-4 h-4" />
                            Current Flow Path
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="relative bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-xl p-8 min-h-[400px]">
                            {/* Circular current visualization */}
                            <div className="relative w-full h-80 flex items-center justify-center">
                              {/* Center accumulation zone */}
                              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-red-500/20 border-4 border-red-500/40 flex items-center justify-center animate-pulse">
                                <div className="text-center">
                                  <Trash2 className="w-8 h-8 text-red-500 mx-auto mb-1" />
                                  <div className="text-xs font-bold text-red-600">Accumulation</div>
                                  <div className="text-xs text-red-600">Zone</div>
                                </div>
                              </div>

                              {/* Current flow points */}
                              {selectedCurrentData.pathCoordinates.map((coord, index) => {
                                const angle = (index / selectedCurrentData.pathCoordinates.length) * 2 * Math.PI;
                                const radius = 140;
                                const x = Math.cos(angle) * radius;
                                const y = Math.sin(angle) * radius;
                                
                                return (
                                  <div
                                    key={index}
                                    className="absolute"
                                    style={{
                                      left: `calc(50% + ${x}px)`,
                                      top: `calc(50% + ${y}px)`,
                                      transform: 'translate(-50%, -50%)',
                                      animation: `fadeIn 0.5s ease-out ${index * 0.2}s both`
                                    }}
                                  >
                                    <div className="relative group">
                                      <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-lg animate-pulse" />
                                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                        {coord.label}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}

                              {/* Animated flow arrows */}
                              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                                <defs>
                                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                                    <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
                                  </marker>
                                </defs>
                                {selectedCurrentData.pathCoordinates.map((_, index) => {
                                  const angle1 = (index / selectedCurrentData.pathCoordinates.length) * 2 * Math.PI;
                                  const angle2 = ((index + 1) / selectedCurrentData.pathCoordinates.length) * 2 * Math.PI;
                                  const radius = 140;
                                  const x1 = 50 + Math.cos(angle1) * radius / 4;
                                  const y1 = 50 + Math.sin(angle1) * radius / 4;
                                  const x2 = 50 + Math.cos(angle2) * radius / 4;
                                  const y2 = 50 + Math.sin(angle2) * radius / 4;
                                  
                                  return (
                                    <line
                                      key={index}
                                      x1={`${x1}%`}
                                      y1={`${y1}%`}
                                      x2={`${x2}%`}
                                      y2={`${y2}%`}
                                      stroke="#3b82f6"
                                      strokeWidth="2"
                                      markerEnd="url(#arrowhead)"
                                      strokeDasharray="5,5"
                                      opacity="0.6"
                                    >
                                      <animate
                                        attributeName="stroke-dashoffset"
                                        from="10"
                                        to="0"
                                        dur="2s"
                                        repeatCount="indefinite"
                                      />
                                    </line>
                                  );
                                })}
                              </svg>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Formation & Impact */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <Globe2 className="w-4 h-4 text-blue-600" />
                            How It Forms
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{selectedCurrentData.formation}</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-600" />
                            Environmental Impact
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{selectedCurrentData.impact}</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Plastic Sources */}
                    <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/20">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Factory className="w-5 h-5" />
                          Plastic Sources by Region
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedCurrentData.plasticSources.map((source, index) => {
                            const match = source.match(/(.+?)\s*\((\d+)%\)/);
                            if (!match) return null;
                            const [, region, percentage] = match;
                            
                            return (
                              <div key={index} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>{region}</span>
                                  <span className="font-medium">{percentage}%</span>
                                </div>
                                <div className="h-3 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-red-600 to-orange-600 transition-all duration-1000 ease-out"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-6 p-4 rounded-lg bg-background/50 border">
                          <div className="flex items-start gap-3">
                            <Droplets className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-muted-foreground">
                              <strong>Did you know?</strong> Ocean currents can carry plastic debris thousands of miles 
                              from its source. A bottle discarded in California can end up in the middle of the Pacific 
                              within months, trapped in the gyre for decades.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plastic Origins Explorer */}
          <TabsContent value="origins" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Factory className="w-5 h-5" />
                  Plastic Origins Explorer
                </CardTitle>
                <CardDescription>
                  Click on any item to discover its journey from factory to ocean
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Item Selection Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                  {plasticItems.map(item => (
                    <Button
                      key={item.id}
                      variant={selectedItem === item.id ? 'default' : 'outline'}
                      className="h-auto flex-col gap-3 py-6 hover:scale-105 transition-all"
                      onClick={() => setSelectedItem(item.id)}
                    >
                      <span className="text-4xl">{item.icon}</span>
                      <span className="text-xs text-center">{item.name}</span>
                    </Button>
                  ))}
                </div>

                {/* Selected Item Details */}
                {selectedItemData ? (
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-2">
                      <span className="text-6xl">{selectedItemData.icon}</span>
                      <div>
                        <h2 className="text-3xl font-bold">{selectedItemData.name}</h2>
                        <p className="text-muted-foreground">{selectedItemData.material}</p>
                      </div>
                    </div>

                    {/* Journey Steps */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Card>
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Factory className="w-5 h-5 text-blue-600" />
                            <CardTitle className="text-base">Origin</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <p className="text-sm font-medium">Main Producers</p>
                          <p className="text-sm text-muted-foreground">{selectedItemData.origin}</p>
                          <Badge variant="outline" className="mt-2">
                            {selectedItemData.annualProduction}
                          </Badge>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Ship className="w-5 h-5 text-purple-600" />
                            <CardTitle className="text-base">Manufacturing</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{selectedItemData.manufacturing}</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Droplets className="w-5 h-5 text-cyan-600" />
                            <CardTitle className="text-base">Path to Ocean</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{selectedItemData.oceanPath}</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-amber-600" />
                            <CardTitle className="text-base">Decomposition</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <p className="text-sm font-medium">{selectedItemData.decompositionTime}</p>
                          <p className="text-sm text-muted-foreground">{selectedItemData.microplastics}</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Statistics */}
                    <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/20">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Trash2 className="w-5 h-5" />
                          Waste Distribution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Recycled</span>
                              <span className="font-medium text-green-600">{selectedItemData.stats.recycled}</span>
                            </div>
                            <div className="h-3 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-green-600"
                                style={{ width: selectedItemData.stats.recycled }}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Landfill</span>
                              <span className="font-medium text-yellow-600">{selectedItemData.stats.landfill}</span>
                            </div>
                            <div className="h-3 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-yellow-600"
                                style={{ width: selectedItemData.stats.landfill }}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Ends up in Ocean</span>
                              <span className="font-medium text-red-600">{selectedItemData.stats.ocean}</span>
                            </div>
                            <div className="h-3 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-red-600"
                                style={{ width: selectedItemData.stats.ocean }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 p-4 rounded-lg bg-background/50 border">
                          <div className="flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-muted-foreground">
                              <strong>Impact:</strong> Every year, {selectedItemData.annualProduction.toLowerCase()} are produced globally, 
                              with {selectedItemData.stats.ocean} ending up in our oceans where they persist for {selectedItemData.decompositionTime}.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Marine Life Impact */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Fish className="w-5 h-5" />
                          Impact on Marine Life
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="text-center p-4 rounded-lg bg-muted/50">
                            <div className="text-3xl mb-2">🐢</div>
                            <p className="text-sm font-medium">Sea Turtles</p>
                            <p className="text-xs text-muted-foreground mt-1">Mistake for food</p>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-muted/50">
                            <div className="text-3xl mb-2">🐋</div>
                            <p className="text-sm font-medium">Whales</p>
                            <p className="text-xs text-muted-foreground mt-1">Ingestion & entanglement</p>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-muted/50">
                            <div className="text-3xl mb-2">🐟</div>
                            <p className="text-sm font-medium">Fish</p>
                            <p className="text-xs text-muted-foreground mt-1">Microplastic consumption</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Globe2 className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                    <p className="text-muted-foreground">Select a plastic item above to explore its journey</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OceanExplorer;
