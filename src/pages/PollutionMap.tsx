import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card, CardContent } from '@/components/ui/card';
import { Map as MapIcon, Navigation, Layers, Filter } from 'lucide-react';
import { API_KEYS } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

mapboxgl.accessToken = API_KEYS.MAPBOX;

type PollutionType = 'all' | 'microplastics' | 'fishing-gear' | 'bottles' | 'industrial';

const PollutionMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [pollutionFilter, setPollutionFilter] = useState<PollutionType>('all');
  const [mapLoaded, setMapLoaded] = useState(false);

  // Major ocean pollution hotspots
  const pollutionHotspots = [
    {
      name: 'Great Pacific Garbage Patch',
      coordinates: [-140, 35],
      severity: 10,
      plasticTons: 80000,
      description: 'The largest accumulation zone of ocean plastics in the world',
      types: ['microplastics', 'fishing-gear', 'bottles', 'industrial']
    },
    {
      name: 'North Atlantic Garbage Patch',
      coordinates: [-40, 40],
      severity: 8,
      plasticTons: 20000,
      description: 'Second largest ocean plastic accumulation zone',
      types: ['microplastics', 'bottles', 'industrial']
    },
    {
      name: 'Indian Ocean Garbage Patch',
      coordinates: [80, -10],
      severity: 7,
      plasticTons: 15000,
      description: 'Growing plastic accumulation in the Indian Ocean',
      types: ['microplastics', 'fishing-gear', 'bottles']
    },
    {
      name: 'South Pacific Garbage Patch',
      coordinates: [-120, -30],
      severity: 6,
      plasticTons: 12000,
      description: 'Plastic accumulation zone in the South Pacific',
      types: ['microplastics', 'bottles']
    },
    {
      name: 'Manila Bay, Philippines',
      coordinates: [120.9, 14.6],
      severity: 9,
      plasticTons: 5000,
      description: 'One of the most polluted coastal areas globally',
      types: ['bottles', 'industrial']
    },
    {
      name: 'Mediterranean Sea',
      coordinates: [15, 36],
      severity: 8,
      plasticTons: 7000,
      description: 'High microplastic concentrations, affects tourism and marine life',
      types: ['microplastics', 'bottles']
    },
    {
      name: 'North Sea Fishing Grounds',
      coordinates: [3, 56],
      severity: 7,
      plasticTons: 4500,
      description: 'High concentration of abandoned fishing gear',
      types: ['fishing-gear', 'microplastics']
    },
    {
      name: 'Bay of Bengal',
      coordinates: [88, 15],
      severity: 8,
      plasticTons: 6000,
      description: 'Industrial waste and plastic bottles from dense coastal populations',
      types: ['industrial', 'bottles', 'microplastics']
    },
    {
      name: 'Gulf of Mexico',
      coordinates: [-90, 25],
      severity: 7,
      plasticTons: 5500,
      description: 'Microplastic pollution from Mississippi River and industrial discharge',
      types: ['microplastics', 'industrial']
    },
  ];

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Initialize map
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      projection: 'globe',
      zoom: 1.5,
      center: [0, 20],
      pitch: 0,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({ visualizePitch: true }),
      'top-right'
    );

    // Add atmosphere
    map.current.on('style.load', () => {
      if (!map.current) return;

      map.current.setFog({
        color: 'rgb(135, 206, 235)',
        'high-color': 'rgb(100, 150, 200)',
        'horizon-blend': 0.1,
      });

  // (Removed cleanup route lines - they made the map cluttered)

      // Add heatmap layer for pollution intensity
      map.current.addSource('hotspots', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: pollutionHotspots.map(spot => ({
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: spot.coordinates
            },
            properties: {
              severity: spot.severity
            }
          }))
        }
      });

      map.current.addLayer({
        id: 'hotspots-heat',
        type: 'heatmap',
        source: 'hotspots',
        paint: {
          'heatmap-weight': ['get', 'severity'],
          'heatmap-intensity': 1,
          'heatmap-color': [
            'interpolate',
            ['linear'],
            ['heatmap-density'],
            0, 'rgba(33,102,172,0)',
            0.2, 'rgb(103,169,207)',
            0.4, 'rgb(209,229,240)',
            0.6, 'rgb(253,219,199)',
            0.8, 'rgb(239,138,98)',
            1, 'rgb(178,24,43)'
          ],
          'heatmap-radius': 80,
          'heatmap-opacity': 0.7
        }
      });

      // Add simplified hotspot markers with hover popups
      const addMarkers = (hotspotsToShow: typeof pollutionHotspots) => {
        // Remove existing markers
        markers.current.forEach(marker => marker.remove());
        markers.current = [];

        hotspotsToShow.forEach((hotspot) => {
          const el = document.createElement('div');
          const size = 12 + hotspot.severity * 2;
          el.style.width = `${size}px`;
          el.style.height = `${size}px`;
          el.style.backgroundColor = 'rgba(255, 80, 80, 0.95)';
          el.style.border = '2px solid rgba(255,255,255,0.9)';
          el.style.borderRadius = '50%';
          el.style.cursor = 'pointer';

          const marker = new mapboxgl.Marker({ element: el })
            .setLngLat(hotspot.coordinates as [number, number])
            .addTo(map.current!);

          markers.current.push(marker);

          // Popup shown on hover
          let popup: mapboxgl.Popup | null = null;

          el.addEventListener('mouseenter', () => {
            const typesHtml = hotspot.types.map(type => 
              `<span style="display: inline-block; padding: 2px 6px; margin: 2px; background: rgba(59, 130, 246, 0.2); border-radius: 4px; font-size: 10px;">${pollutionTypeInfo[type as PollutionType].icon} ${pollutionTypeInfo[type as PollutionType].label}</span>`
            ).join('');

            popup = new mapboxgl.Popup({ offset: 10, closeButton: false })
              .setLngLat(hotspot.coordinates as [number, number])
              .setHTML(`
                <div style="padding: 8px; min-width: 200px; color: #1a1a1a;">
                  <strong style="font-size: 14px; display: block; margin-bottom: 6px; color: #1a1a1a;">${hotspot.name}</strong>
                  <div style="font-size: 12px; margin-top: 4px; color: #333;">Severity: ${hotspot.severity}/10</div>
                  <div style="font-size: 12px; margin-top: 2px; color: #333;">Est. Plastic: ${hotspot.plasticTons.toLocaleString()} tons</div>
                  <div style="margin-top: 6px;">${typesHtml}</div>
                  <div style="font-size: 11px; margin-top: 6px; color: #555; font-style: italic;">${hotspot.description}</div>
                </div>
              `)
              .addTo(map.current!);
          });

          el.addEventListener('mouseleave', () => {
            if (popup) {
              popup.remove();
              popup = null;
            }
          });

          // Click still opens the details panel and zooms in
          el.addEventListener('click', () => {
            setSelectedLocation(hotspot);
            map.current?.flyTo({
              center: hotspot.coordinates as [number, number],
              zoom: 5,
              duration: 1400,
            });
          });
        });
      };

      // Initial markers
      addMarkers(pollutionHotspots);
      setMapLoaded(true);
    });

    // Rotation animation
    let userInteracting = false;
    const secondsPerRevolution = 240;

    const spinGlobe = () => {
      if (!map.current || userInteracting) return;
      const zoom = map.current.getZoom();
      if (zoom < 3) {
        const distancePerSecond = 360 / secondsPerRevolution;
        const center = map.current.getCenter();
        center.lng -= distancePerSecond;
        map.current.easeTo({ center, duration: 1000, easing: (n) => n });
      }
    };

    map.current.on('mousedown', () => {
      userInteracting = true;
    });
    map.current.on('mouseup', () => {
      userInteracting = false;
      spinGlobe();
    });
    map.current.on('moveend', spinGlobe);

    spinGlobe();

    return () => {
      map.current?.remove();
    };
  }, []);

  // Update markers when filter changes
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    const filtered = getFilteredHotspots();
    
    // Remove existing markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];

    // Add filtered markers
    filtered.forEach((hotspot) => {
      const el = document.createElement('div');
      const size = 12 + hotspot.severity * 2;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.backgroundColor = 'rgba(255, 80, 80, 0.95)';
      el.style.border = '2px solid rgba(255,255,255,0.9)';
      el.style.borderRadius = '50%';
      el.style.cursor = 'pointer';
      el.style.transition = 'all 0.3s ease';

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat(hotspot.coordinates as [number, number])
        .addTo(map.current!);

      markers.current.push(marker);

      // Popup shown on hover
      let popup: mapboxgl.Popup | null = null;

      el.addEventListener('mouseenter', () => {
        const typesHtml = hotspot.types.map(type => 
          `<span style="display: inline-block; padding: 2px 6px; margin: 2px; background: rgba(59, 130, 246, 0.2); border-radius: 4px; font-size: 10px;">${pollutionTypeInfo[type as PollutionType].icon} ${pollutionTypeInfo[type as PollutionType].label}</span>`
        ).join('');

        popup = new mapboxgl.Popup({ offset: 10, closeButton: false })
          .setLngLat(hotspot.coordinates as [number, number])
          .setHTML(`
            <div style="padding: 8px; min-width: 200px; color: #1a1a1a;">
              <strong style="font-size: 14px; display: block; margin-bottom: 6px; color: #1a1a1a;">${hotspot.name}</strong>
              <div style="font-size: 12px; margin-top: 4px; color: #333;">Severity: ${hotspot.severity}/10</div>
              <div style="font-size: 12px; margin-top: 2px; color: #333;">Est. Plastic: ${hotspot.plasticTons.toLocaleString()} tons</div>
              <div style="margin-top: 6px;">${typesHtml}</div>
              <div style="font-size: 11px; margin-top: 6px; color: #555; font-style: italic;">${hotspot.description}</div>
            </div>
          `)
          .addTo(map.current!);
      });

      el.addEventListener('mouseleave', () => {
        if (popup) {
          popup.remove();
          popup = null;
        }
      });

      el.addEventListener('click', () => {
        setSelectedLocation(hotspot);
        map.current?.flyTo({
          center: hotspot.coordinates as [number, number],
          zoom: 5,
          duration: 1400,
        });
      });
    });
  }, [pollutionFilter, mapLoaded]);

  // Toggle heatmap layer visibility when the state changes
  useEffect(() => {
    if (!map.current) return;
    if (map.current.getLayer && map.current.getLayer('hotspots-heat')) {
      try {
        map.current.setLayoutProperty(
          'hotspots-heat',
          'visibility',
          showHeatmap ? 'visible' : 'none'
        );
      } catch (e) {
        // ignore if layer not ready
      }
    }
  }, [showHeatmap]);

  const getSeverityColor = (severity: number) => {
    if (severity >= 9) return 'text-destructive';
    if (severity >= 7) return 'text-accent';
    if (severity >= 5) return 'text-secondary';
    return 'text-muted-foreground';
  };

  const getFilteredHotspots = () => {
    if (pollutionFilter === 'all') return pollutionHotspots;
    return pollutionHotspots.filter(spot => spot.types.includes(pollutionFilter));
  };

  const pollutionTypeInfo: Record<PollutionType, { label: string; icon: string; color: string; description: string }> = {
    'all': {
      label: 'All Types',
      icon: '🌊',
      color: 'bg-blue-600',
      description: 'Show all pollution types'
    },
    'microplastics': {
      label: 'Microplastics',
      icon: '🔬',
      color: 'bg-purple-600',
      description: 'Tiny plastic particles < 5mm, from degraded plastics'
    },
    'fishing-gear': {
      label: 'Fishing Gear',
      icon: '🎣',
      color: 'bg-cyan-600',
      description: 'Abandoned nets, lines, and traps (ghost fishing)'
    },
    'bottles': {
      label: 'Plastic Bottles',
      icon: '🍾',
      color: 'bg-amber-600',
      description: 'Single-use beverage containers'
    },
    'industrial': {
      label: 'Industrial Waste',
      icon: '🏭',
      color: 'bg-red-600',
      description: 'Manufacturing byproducts and chemical waste'
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-screen">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-background/95 to-transparent backdrop-blur-sm p-6">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                  <MapIcon className="w-8 h-8 text-primary" />
                  Ocean Pollution Map
                </h1>
                <p className="text-muted-foreground mt-1">
                  Interactive view of global ocean pollution hotspots
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setShowHeatmap(!showHeatmap)}
                className="gap-2"
              >
                <Layers className="w-4 h-4" />
                {showHeatmap ? 'Hide' : 'Show'} Hotspots
              </Button>
            </div>

            {/* Pollution Type Filters */}
            <Card className="bg-background/80 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Filter className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold">Filter by Pollution Type:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(pollutionTypeInfo) as PollutionType[]).map((type) => {
                    const info = pollutionTypeInfo[type];
                    const isActive = pollutionFilter === type;
                    const count = type === 'all' ? pollutionHotspots.length : pollutionHotspots.filter(h => h.types.includes(type)).length;
                    
                    return (
                      <Button
                        key={type}
                        variant={isActive ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setPollutionFilter(type)}
                        className={`transition-all hover:scale-105 ${isActive ? info.color + ' hover:opacity-90' : ''}`}
                      >
                        <span className="mr-2">{info.icon}</span>
                        {info.label}
                        <Badge variant="secondary" className="ml-2 text-xs">
                          {count}
                        </Badge>
                      </Button>
                    );
                  })}
                </div>
                {pollutionFilter !== 'all' && (
                  <div className="mt-3 p-2 rounded bg-muted/50 animate-fade-in">
                    <p className="text-xs text-muted-foreground">
                      {pollutionTypeInfo[pollutionFilter].description}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Container */}
        <div ref={mapContainer} className="absolute inset-0" />

        {/* Location Details Panel */}
        {selectedLocation && (
          <Card className="absolute bottom-6 left-6 w-96 z-10 animate-fade-in">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">{selectedLocation.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {selectedLocation.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Severity Level:</span>
                  <span className={`text-lg font-bold ${getSeverityColor(selectedLocation.severity)}`}>
                    {selectedLocation.severity}/10
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Estimated Plastic:</span>
                  <span className="text-lg font-bold text-accent">
                    {selectedLocation.plasticTons.toLocaleString()} tons
                  </span>
                </div>

                {selectedLocation.types && (
                  <div className="pt-3 border-t">
                    <span className="text-sm font-medium block mb-2">Pollution Types:</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedLocation.types.map((type: string) => {
                        const info = pollutionTypeInfo[type as PollutionType];
                        return (
                          <Badge key={type} variant="secondary" className="text-xs">
                            {info.icon} {info.label}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t">
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <Navigation className="w-4 h-4" />
                    <span>
                      {Math.abs(selectedLocation.coordinates[1]).toFixed(2)}°
                      {selectedLocation.coordinates[1] >= 0 ? 'N' : 'S'},{' '}
                      {Math.abs(selectedLocation.coordinates[0]).toFixed(2)}°
                      {selectedLocation.coordinates[0] >= 0 ? 'E' : 'W'}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedLocation(null)}
                className="w-full mt-4"
              >
                Close
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Legend */}
        <Card className="absolute bottom-6 right-6 z-10">
          <CardContent className="p-4">
            <h4 className="font-semibold mb-3">Severity Scale</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-destructive" />
                <span className="text-sm">Critical (9-10)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-accent" />
                <span className="text-sm">High (7-8)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-secondary" />
                <span className="text-sm">Medium (5-6)</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

  {/* no custom pulsing styles - markers are simplified */}
    </div>
  );
};

export default PollutionMap;
