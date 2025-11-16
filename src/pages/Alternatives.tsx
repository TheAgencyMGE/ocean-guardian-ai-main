import { useState } from 'react';
import { Leaf, Search, Loader2, ShoppingBag, TrendingUp, Trash2, Plus, DollarSign, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { findAlternatives, SustainableAlternative } from '@/lib/api';
import { incrementAlternatives, getEcoSwaps, saveEcoSwap, removeEcoSwap } from '@/lib/storage';
import { toast } from 'sonner';

const Alternatives = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentProduct, setCurrentProduct] = useState('');
  const [alternatives, setAlternatives] = useState<SustainableAlternative[]>([]);
  const [savedSwaps, setSavedSwaps] = useState(getEcoSwaps());
  const [showCostAnalysis, setShowCostAnalysis] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a product name');
      return;
    }

    setLoading(true);
    setCurrentProduct(searchQuery);
    try {
      toast.info('Finding sustainable alternatives...');
      const results = await findAlternatives(searchQuery);
      setAlternatives(results);
      incrementAlternatives(results.length);
      toast.success(`Found ${results.length} alternatives!`);
    } catch (error) {
      toast.error('Failed to find alternatives');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSwap = () => {
    if (alternatives.length === 0) return;
    saveEcoSwap({
      originalProduct: currentProduct,
      alternatives,
    });
    setSavedSwaps(getEcoSwaps());
    toast.success('Added to your eco-swaps!');
  };

  const handleRemoveSwap = (id: string) => {
    removeEcoSwap(id);
    setSavedSwaps(getEcoSwaps());
    toast.success('Removed from eco-swaps');
  };

  const getMaterialColor = (material: string) => {
    const lower = material.toLowerCase();
    if (lower.includes('bamboo') || lower.includes('wood')) return 'bg-success';
    if (lower.includes('stainless') || lower.includes('metal')) return 'bg-secondary';
    if (lower.includes('glass')) return 'bg-primary';
    if (lower.includes('silicone')) return 'bg-accent';
    return 'bg-muted-foreground';
  };

  // Parse cost from string like "$5-10 more initially" or "$2-3 cheaper"
  const parseCostDifference = (costStr: string) => {
    const match = costStr.match(/\$?(\d+(?:\.\d+)?)/);
    if (!match) return 0;
    const baseNum = parseFloat(match[1]);
    return costStr.toLowerCase().includes('cheaper') || costStr.toLowerCase().includes('less') ? -baseNum : baseNum;
  };

  const calculateLongTermSavings = () => {
    if (alternatives.length === 0) return null;
    
    const avgInitialCost = alternatives.reduce((sum, alt) => sum + parseCostDifference(alt.costDifference), 0) / alternatives.length;
    
    // Sustainable products typically last 2-5x longer, saving replacement costs
    const annualSavings = avgInitialCost < 0 ? Math.abs(avgInitialCost) * 12 : 0;
    const replacementSavings = avgInitialCost >= 0 ? avgInitialCost * 0.8 : 0; // 80% of initial cost saved per year due to longevity
    
    return {
      year1: -avgInitialCost + replacementSavings * 0.5,
      year3: -avgInitialCost + (replacementSavings * 2.5) + (annualSavings * 3),
      year5: -avgInitialCost + (replacementSavings * 4.5) + (annualSavings * 5),
    };
  };

  const costAnalysis = calculateLongTermSavings();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-ocean-light py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <Leaf className="w-16 h-16 text-success mx-auto mb-4 animate-float" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sustainable Alternative Finder</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover eco-friendly alternatives to plastic products with AI-powered recommendations
          </p>
        </div>

        {/* Search Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  placeholder="e.g., plastic water bottle, shopping bags, straws..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="h-12 text-lg"
                />
              </div>
              <Button
                onClick={handleSearch}
                disabled={loading}
                size="lg"
                className="px-8"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Find Alternatives
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {alternatives.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                Alternatives for "{currentProduct}"
              </h2>
              <div className="flex gap-3">
                <Button 
                  onClick={() => setShowCostAnalysis(!showCostAnalysis)} 
                  variant="outline"
                  className="transition-all hover:scale-105"
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  {showCostAnalysis ? 'Hide' : 'Show'} Cost Analysis
                </Button>
                <Button onClick={handleSaveSwap} variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Save to My Swaps
                </Button>
              </div>
            </div>

            {/* Cost Analysis Card */}
            {showCostAnalysis && costAnalysis && (
              <Card className="mb-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20 animate-fade-in overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-green-600" />
                    Long-Term Cost Savings Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-sm text-muted-foreground">
                    While eco-friendly alternatives may cost more initially, they save money over time 
                    due to superior durability and reduced replacement frequency.
                  </p>

                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { year: 1, amount: costAnalysis.year1, color: 'from-amber-500 to-orange-500' },
                      { year: 3, amount: costAnalysis.year3, color: 'from-green-500 to-emerald-500' },
                      { year: 5, amount: costAnalysis.year5, color: 'from-green-600 to-teal-600' }
                    ].map(({ year, amount, color }) => {
                      const isPositive = amount > 0;
                      const percentage = Math.min(Math.abs(amount) / 100 * 100, 100);
                      
                      return (
                        <div key={year} className="space-y-3">
                          <div className="flex justify-between items-baseline">
                            <span className="text-sm font-medium">After {year} {year === 1 ? 'Year' : 'Years'}</span>
                            <span className={`text-2xl font-bold ${isPositive ? 'text-green-600' : 'text-amber-600'}`}>
                              {isPositive ? '+' : ''}{amount > 0 ? '$' : '-$'}{Math.abs(amount).toFixed(0)}
                            </span>
                          </div>
                          
                          <div className="relative h-32 bg-muted rounded-lg overflow-hidden">
                            <div 
                              className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${color} transition-all duration-1000 ease-out`}
                              style={{ 
                                height: `${percentage}%`,
                                animation: 'slideUp 0.8s ease-out'
                              }}
                            />
                            <div className="absolute inset-0 flex items-end justify-center pb-2">
                              <span className="text-xs font-medium text-white drop-shadow-lg">
                                {isPositive ? 'Savings' : 'Investment'}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-center text-muted-foreground">
                            {isPositive 
                              ? `${(percentage * 2).toFixed(0)}% return on investment` 
                              : 'Initial cost period'}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-start gap-3 p-4 rounded-lg bg-background/50 border border-green-500/20">
                    <Leaf className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <strong className="text-green-600">Environmental Bonus:</strong> Beyond financial savings, 
                      switching to sustainable alternatives prevents approximately{' '}
                      <strong>{(alternatives.length * 2.5).toFixed(1)}kg</strong> of plastic from entering 
                      our oceans over 5 years.
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {alternatives.map((alt, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                      <span>{alt.productName}</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs text-white ${getMaterialColor(
                          alt.material
                        )}`}
                      >
                        {alt.material}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm text-success mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Environmental Benefits
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {alt.environmentalBenefits}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Cost</h4>
                        <p className="text-sm text-muted-foreground">{alt.costDifference}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Longevity</h4>
                        <p className="text-sm text-muted-foreground">{alt.longevity}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-1 flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4" />
                        Where to Buy
                      </h4>
                      <p className="text-sm text-muted-foreground">{alt.whereToBuy}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Saved Swaps Section */}
        {savedSwaps.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Eco-Swaps</h2>
            <div className="space-y-6">
              {savedSwaps.map((swap) => (
                <Card key={swap.id} className="bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Leaf className="w-5 h-5 text-success" />
                        {swap.originalProduct}
                      </CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveSwap(swap.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      {swap.alternatives.slice(0, 3).map((alt, index) => (
                        <div
                          key={index}
                          className="p-4 rounded-lg bg-muted/50 border border-border"
                        >
                          <h4 className="font-semibold mb-2">{alt.productName}</h4>
                          <p className="text-xs text-muted-foreground mb-2">
                            {alt.material}
                          </p>
                          <p className="text-xs">{alt.environmentalBenefits}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {alternatives.length === 0 && !loading && (
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="py-20 text-center">
              <Search className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Find Your Sustainable Swap</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Search for any plastic product to discover eco-friendly alternatives 
                that are better for our oceans
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Alternatives;
