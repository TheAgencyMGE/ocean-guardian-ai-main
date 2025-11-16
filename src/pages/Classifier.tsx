import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Camera, Upload, Loader2, AlertCircle, CheckCircle, Share2, BarChart3, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { detectObjects, classifyDebris, DebrisClassification } from '@/lib/api';
import { incrementClassifications, saveClassification, getClassificationStats } from '@/lib/storage';
import { toast } from 'sonner';

const Classifier = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<DebrisClassification[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showStats, setShowStats] = useState(false);
  const [stats, setStats] = useState(getClassificationStats());

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target?.result as string;
      setImage(base64);
      setResults([]);
      setError(null);
      setLoading(true);

      try {
        // Step 1: Vision API
        toast.info('Analyzing image...');
        const visionResults = await detectObjects(base64);
        
        // Step 2: Gemini Classification
        toast.info('Classifying debris...');
        const classifications = await classifyDebris(visionResults);
        
        setResults(classifications);
        incrementClassifications(classifications.length);
        
        // Save to history
        saveClassification({
          imageUrl: base64,
          results: classifications,
          itemCount: classifications.length
        });
        
        // Update stats
        setStats(getClassificationStats());
        
        toast.success(`Identified ${classifications.length} items!`);
      } catch (err) {
        setError('Failed to classify image. Please try again.');
        toast.error('Classification failed');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
  });

  const shareResults = () => {
    const text = `I classified ${results.length} marine debris items using OceanGuardian AI! 🌊`;
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    }
  };

  const categoryColors: Record<string, string> = {
    'plastic bottles': 'bg-blue-500',
    'fishing gear': 'bg-cyan-500',
    'microplastics': 'bg-purple-500',
    'food wrappers': 'bg-orange-500',
    'straws/utensils': 'bg-red-500',
    'other debris': 'bg-gray-500',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-ocean-light py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <Camera className="w-16 h-16 text-primary mx-auto mb-4 animate-float" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Marine Debris Classifier</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Upload a photo of beach litter or ocean debris, and our AI will identify and classify each item
          </p>
        </div>

        {/* Statistics Toggle */}
        {stats.totalSessions > 0 && (
          <div className="mb-6 flex justify-center">
            <Button
              onClick={() => setShowStats(!showStats)}
              variant="outline"
              className="transition-all hover:scale-105"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              {showStats ? 'Hide' : 'Show'} Analysis History
            </Button>
          </div>
        )}

        {/* Statistics Dashboard */}
        {showStats && stats.totalSessions > 0 && (
          <Card className="mb-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Your Classification History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg bg-background/50 border">
                  <div className="text-3xl font-bold text-primary mb-1">{stats.totalSessions}</div>
                  <div className="text-xs text-muted-foreground">Total Scans</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/50 border">
                  <div className="text-3xl font-bold text-accent mb-1">{stats.totalItems}</div>
                  <div className="text-xs text-muted-foreground">Items Classified</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/50 border">
                  <div className="text-3xl font-bold text-success mb-1">
                    {Object.keys(stats.categoryBreakdown).length}
                  </div>
                  <div className="text-xs text-muted-foreground">Categories Found</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/50 border">
                  <div className="text-2xl font-bold text-secondary mb-1 truncate">
                    {stats.mostCommonCategory}
                  </div>
                  <div className="text-xs text-muted-foreground">Most Common</div>
                </div>
              </div>

              {/* Category Breakdown Chart */}
              <div>
                <h4 className="font-semibold mb-4">Debris Type Breakdown</h4>
                <div className="space-y-3">
                  {Object.entries(stats.categoryBreakdown)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 6)
                    .map(([category, count]) => {
                      const percentage = ((count / stats.totalItems) * 100).toFixed(1);
                      return (
                        <div key={category} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="capitalize">{category}</span>
                            <span className="font-medium">
                              {count} items ({percentage}%)
                            </span>
                          </div>
                          <div className="h-3 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-1000 ease-out"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Environmental Impact */}
              <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <strong className="text-success">Environmental Impact:</strong> By identifying and 
                    properly disposing of {stats.totalItems} items, you've contributed to keeping our 
                    oceans cleaner. Every piece of debris properly handled prevents harm to marine life!
                  </div>
                </div>
              </div>

              {/* Insights */}
              {stats.totalItems > 10 && (
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <h4 className="font-semibold mb-2 text-sm">💡 Insight</h4>
                  <p className="text-sm text-muted-foreground">
                    {stats.categoryBreakdown['plastic bottles'] > 5 
                      ? "Plastic bottles are a major contributor in your classifications. Consider switching to a reusable water bottle!"
                      : stats.categoryBreakdown['food wrappers'] > 5
                      ? "Food wrappers are common in your scans. Try bringing reusable containers for meals!"
                      : "Great job identifying diverse debris types. This data helps improve ocean conservation efforts!"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Upload Image</CardTitle>
            </CardHeader>
            <CardContent>
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
                  isDragActive
                    ? 'border-primary bg-primary/5 scale-105'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }`}
              >
                <input {...getInputProps()} />
                {image ? (
                  <div className="space-y-4">
                    <img
                      src={image}
                      alt="Uploaded"
                      className="max-h-64 mx-auto rounded-lg shadow-lg"
                    />
                    <p className="text-sm text-muted-foreground">
                      Drop another image to replace
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-16 h-16 text-muted-foreground mx-auto" />
                    <div>
                      <p className="text-lg font-medium mb-2">
                        {isDragActive ? 'Drop image here' : 'Drag & drop an image'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        or click to browse
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {loading && (
                <div className="mt-6 flex items-center justify-center gap-3 text-primary">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="font-medium">Analyzing image...</span>
                </div>
              )}

              {error && (
                <Alert variant="destructive" className="mt-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Classification Results</CardTitle>
                {results.length > 0 && (
                  <Button variant="outline" size="sm" onClick={shareResults}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {results.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Camera className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Upload an image to see classification results</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {results.map((item, index) => (
                    <Card key={index} className="border-l-4 border-l-primary animate-fade-in">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-lg">{item.itemName}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span
                                className={`inline-block px-2 py-1 rounded text-xs text-white ${
                                  categoryColors[item.category.toLowerCase()] || 'bg-gray-500'
                                }`}
                              >
                                {item.category}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                {(item.confidence * 100).toFixed(0)}% confidence
                              </span>
                            </div>
                          </div>
                          <CheckCircle className="w-5 h-5 text-success" />
                        </div>

                        <div className="space-y-2 mt-4">
                          <div>
                            <p className="text-sm font-medium text-accent mb-1">Ocean Impact:</p>
                            <p className="text-sm text-muted-foreground">{item.oceanImpact}</p>
                          </div>

                          <div>
                            <p className="text-sm font-medium text-success mb-1">
                              Proper Disposal:
                            </p>
                            <p className="text-sm text-muted-foreground">{item.disposalMethod}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Educational Facts */}
        <Card className="mt-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary" />
              Did You Know?
            </CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">Plastic Bottles</h4>
              <p className="text-sm text-muted-foreground">
                Over 1 million plastic bottles are purchased every minute globally. 
                Only 9% are recycled properly.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Fishing Gear</h4>
              <p className="text-sm text-muted-foreground">
                Abandoned fishing nets, called "ghost nets," make up 10% of ocean plastic 
                and continue trapping marine life for decades.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Microplastics</h4>
              <p className="text-sm text-muted-foreground">
                Microplastics have been found in 90% of sea salt samples and are consumed 
                by marine animals at all levels of the food chain.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Food Wrappers</h4>
              <p className="text-sm text-muted-foreground">
                Single-use food packaging represents 40% of plastic waste. 
                Most cannot be recycled due to multi-material composition.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Classifier;
