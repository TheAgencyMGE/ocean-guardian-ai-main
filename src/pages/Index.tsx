import { Link } from 'react-router-dom';
import { Camera, Map, Calculator, Leaf, Waves, MessageSquare, Globe2, Fish, Recycle, TrendingUp, ArrowRight, Sparkles, Bot, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StatCounter from '@/components/StatCounter';
import { AnimatedGridPattern, FloatingOrbs } from '@/components/AnimatedBackground';

const Index = () => {
  const features = [
    {
      icon: Camera,
      title: 'Debris Classifier',
      description: 'Upload photos of marine debris and get AI-powered classification with disposal recommendations',
      path: '/classifier',
      gradient: 'from-primary to-secondary',
    },
    {
      icon: Map,
      title: 'Pollution Map',
      description: 'Explore interactive ocean pollution hotspots and cleanup routes worldwide',
      path: '/map',
      gradient: 'from-secondary to-success',
    },
    {
      icon: Calculator,
      title: 'Impact Calculator',
      description: 'Calculate your plastic footprint and get personalized recommendations to reduce ocean pollution',
      path: '/calculator',
      gradient: 'from-accent to-destructive',
    },
    {
      icon: Leaf,
      title: 'Alternative Finder',
      description: 'Discover sustainable alternatives to plastic products with environmental impact comparisons',
      path: '/alternatives',
      gradient: 'from-success to-primary',
    },
    {
      icon: Globe2,
      title: 'Ocean Explorer',
      description: 'Journey through time with interactive timeline and trace plastic origins from factory to ocean',
      path: '/explorer',
      gradient: 'from-violet-500 to-purple-500',
    },
    {
      icon: MessageSquare,
      title: 'AI Chat Assistant',
      description: 'Get instant answers about ocean conservation, pollution hotspots, and sustainable living tips',
      path: '/chat',
      gradient: 'from-blue-500 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Split Layout */}
      <section className="relative overflow-hidden border-b">
        <FloatingOrbs />
        <AnimatedGridPattern />
        
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
                  Protect Our Oceans with
                  <span className="block mt-2 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    Artificial Intelligence
                  </span>
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                  Harness cutting-edge AI to identify marine debris, track pollution hotspots, 
                  calculate your environmental impact, and discover sustainable alternatives.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/classifier">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/map">
                    <Map className="w-4 h-4 mr-2" />
                    Explore Map
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Side - Interactive Preview Cards */}
            <div className="relative h-[600px] hidden lg:block">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Card Stack with Slight Overlap and Animations */}

                {/* Card 1: Chatbot - Left */}
                <Link
                  to="/chat"
                  className="absolute top-16 -left-16 w-80 h-96 group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-4 hover:z-30 z-10"
                  style={{ transform: 'translateX(100px) rotate(-8deg)' }}
                >
                  <div className="relative h-full">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500" />
                    <Card className="relative h-full border-2 overflow-hidden bg-background">
                      <CardContent className="p-6 h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600">
                            <MessageSquare className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">AI Chat</h3>
                            <p className="text-xs text-muted-foreground">Ask anything</p>
                          </div>
                        </div>
                        
                        {/* Simulated Chat Interface with Typing Animation */}
                        <div className="flex-1 space-y-3 overflow-hidden">
                          <div className="flex gap-2 animate-slide-in-1">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shrink-0">
                              <Bot className="w-3 h-3 text-white" />
                            </div>
                            <div className="bg-muted rounded-lg px-3 py-2 text-xs">
                              <span className="typing-text">Hello! How can I help you today?</span>
                            </div>
                          </div>
                          
                          <div className="flex gap-2 justify-end animate-slide-in-2">
                            <div className="bg-primary text-primary-foreground rounded-lg px-3 py-2 text-xs max-w-[70%]">
                              <span className="typing-text-delay-1">Tell me about ocean hotspots</span>
                            </div>
                            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                              <User className="w-3 h-3 text-primary-foreground" />
                            </div>
                          </div>
                          
                          {/* Typing indicator */}
                          <div className="flex gap-2 animate-slide-in-3">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shrink-0">
                              <Bot className="w-3 h-3 text-white" />
                            </div>
                            <div className="bg-muted rounded-lg px-3 py-2">
                              <div className="flex gap-1">
                                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <Badge className="mt-4 self-start group-hover:scale-105 transition-transform" variant="secondary">
                          Click to chat
                        </Badge>
                      </CardContent>
                    </Card>
                  </div>
                </Link>

                {/* Card 2: Map - Center (Elevated) */}
                <Link
                  to="/map"
                  className="absolute top-8 left-1/2 w-80 h-96 group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-4 hover:z-30 z-20"
                  style={{ transform: 'translateX(calc(-50% + 100px)) rotate(0deg)' }}
                >
                  <div className="relative h-full">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500" />
                    <Card className="relative h-full border-2 overflow-hidden bg-background">
                      <CardContent className="p-6 h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-600 to-teal-600">
                            <Map className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">Pollution Map</h3>
                            <p className="text-xs text-muted-foreground">Global view</p>
                          </div>
                        </div>
                        
                        {/* Simulated Map with Animated Hotspots */}
                        <div className="flex-1 relative bg-gradient-to-br from-blue-950/20 to-emerald-950/20 rounded-lg overflow-hidden border border-border/50">
                          {/* Animated Grid pattern */}
                          <div className="absolute inset-0 opacity-30">
                            <div className="absolute inset-0 animate-grid-pulse" style={{
                              backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.3) 1px, transparent 1px)',
                              backgroundSize: '20px 20px'
                            }} />
                          </div>
                          
                          {/* Animated Hotspots with expanding rings */}
                          <div className="absolute top-1/4 left-1/3">
                            <div className="relative">
                              <div className="absolute inset-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 bg-red-500/30 rounded-full animate-ping" />
                              <div className="absolute inset-0 w-6 h-6 -translate-x-1/2 -translate-y-1/2 bg-red-500/50 rounded-full animate-pulse" />
                              <div className="w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full relative" />
                            </div>
                            {/* Tooltip with slide-in animation */}
                            <div className="absolute left-6 top-0 bg-background/95 backdrop-blur border rounded-lg px-2 py-1 text-[10px] whitespace-nowrap animate-slide-in-right">
                              Pacific Patch • 8M tons
                            </div>
                          </div>
                          
                          <div className="absolute top-1/2 right-1/4">
                            <div className="relative animate-appear-1">
                              <div className="absolute inset-0 w-6 h-6 -translate-x-1/2 -translate-y-1/2 bg-orange-500/30 rounded-full animate-ping" />
                              <div className="w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-orange-500 rounded-full relative" />
                            </div>
                          </div>
                          
                          <div className="absolute bottom-1/3 left-1/2">
                            <div className="relative animate-appear-2">
                              <div className="absolute inset-0 w-6 h-6 -translate-x-1/2 -translate-y-1/2 bg-yellow-500/30 rounded-full animate-ping" />
                              <div className="w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-yellow-500 rounded-full relative" />
                            </div>
                          </div>
                          
                          {/* Scanning line effect */}
                          <div className="absolute inset-0 overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-scan" />
                          </div>
                        </div>
                        
                        <Badge className="mt-4 self-start group-hover:scale-105 transition-transform" variant="secondary">
                          Explore map
                        </Badge>
                      </CardContent>
                    </Card>
                  </div>
                </Link>

                {/* Card 3: Alternative Finder - Right */}
                <Link
                  to="/alternatives"
                  className="absolute top-16 -right-16 w-80 h-96 group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-4 hover:z-30 z-10"
                  style={{ transform: 'translateX(100px) rotate(8deg)' }}
                >
                  <div className="relative h-full">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500" />
                    <Card className="relative h-full border-2 overflow-hidden bg-background">
                      <CardContent className="p-6 h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-green-600 to-emerald-600">
                            <Leaf className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">Alternatives</h3>
                            <p className="text-xs text-muted-foreground">Eco-friendly</p>
                          </div>
                        </div>
                        
                        {/* Simulated Alternative Products with Staggered Animations */}
                        <div className="flex-1 space-y-3 overflow-hidden">
                          <div className="bg-muted/50 rounded-lg p-3 animate-slide-in-bottom-1 border border-border/50">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg animate-pulse-slow" />
                              <div className="flex-1">
                                <div className="text-xs font-semibold">Reusable Water Bottle</div>
                                <div className="text-[10px] text-muted-foreground">Stainless steel</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-[10px]">
                              <Badge variant="outline" className="text-[9px] h-5 animate-bounce-in">-80% waste</Badge>
                              <span className="text-green-600 font-medium flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                Eco-friendly
                              </span>
                            </div>
                            {/* Progress bar animation */}
                            <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-green-600 to-emerald-600 animate-progress" />
                            </div>
                          </div>
                          
                          <div className="bg-muted/50 rounded-lg p-3 animate-slide-in-bottom-2 border border-border/50">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg animate-pulse-slow" style={{ animationDelay: '500ms' }} />
                              <div className="flex-1">
                                <div className="text-xs font-semibold">Bamboo Utensils</div>
                                <div className="text-[10px] text-muted-foreground">Biodegradable</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-[10px]">
                              <Badge variant="outline" className="text-[9px] h-5 animate-bounce-in" style={{ animationDelay: '300ms' }}>-90% plastic</Badge>
                              <span className="text-green-600 font-medium flex items-center gap-1">
                                <Recycle className="w-3 h-3 animate-spin-slow" />
                                Sustainable
                              </span>
                            </div>
                            {/* Progress bar animation */}
                            <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-teal-600 to-cyan-600 animate-progress" style={{ animationDelay: '300ms' }} />
                            </div>
                          </div>
                        </div>
                        
                        <Badge className="mt-4 self-start group-hover:scale-105 transition-transform" variant="secondary">
                          Find alternatives
                        </Badge>
                      </CardContent>
                    </Card>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          /* Typing animation for chat */
          @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
          }
          @keyframes blink {
            50% { border-color: transparent; }
          }
          .typing-text {
            display: inline-block;
            overflow: hidden;
            white-space: nowrap;
            animation: typing 2s steps(30) infinite;
          }
          .typing-text-delay-1 {
            display: inline-block;
            overflow: hidden;
            white-space: nowrap;
            animation: typing 2s steps(20) 1s infinite;
          }
          
          /* Slide in animations */
          @keyframes slide-in {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes slide-in-right {
            from { opacity: 0; transform: translateX(-10px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes slide-in-bottom {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-in-1 {
            animation: slide-in 0.5s ease-out;
          }
          .animate-slide-in-2 {
            animation: slide-in 0.5s ease-out 0.8s both;
          }
          .animate-slide-in-3 {
            animation: slide-in 0.5s ease-out 1.6s both;
          }
          .animate-slide-in-right {
            animation: slide-in-right 0.3s ease-out 0.5s both;
          }
          .animate-slide-in-bottom-1 {
            animation: slide-in-bottom 0.6s ease-out 0.2s both;
          }
          .animate-slide-in-bottom-2 {
            animation: slide-in-bottom 0.6s ease-out 0.5s both;
          }
          
          /* Map animations */
          @keyframes grid-pulse {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.6; }
          }
          @keyframes scan {
            0% { transform: translateY(0); }
            100% { transform: translateY(400px); }
          }
          @keyframes appear {
            from { opacity: 0; transform: scale(0); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-grid-pulse {
            animation: grid-pulse 3s ease-in-out infinite;
          }
          .animate-scan {
            animation: scan 3s linear infinite;
          }
          .animate-appear-1 {
            animation: appear 0.5s ease-out 1s both;
          }
          .animate-appear-2 {
            animation: appear 0.5s ease-out 1.5s both;
          }
          
          /* Alternative animations */
          @keyframes progress {
            from { width: 0; }
            to { width: 80%; }
          }
          @keyframes bounce-in {
            0% { transform: scale(0); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
          @keyframes pulse-slow {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-progress {
            animation: progress 2s ease-out forwards;
          }
          .animate-bounce-in {
            animation: bounce-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          }
          .animate-pulse-slow {
            animation: pulse-slow 2s ease-in-out infinite;
          }
          .animate-spin-slow {
            animation: spin-slow 3s linear infinite;
          }
        `}</style>
      </section>

      {/* Features Section */}
      <section className="py-24 border-b">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="inline-block">Features</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">Powerful Conservation Tools</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive AI-powered features to combat ocean plastic pollution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <Link key={index} to={feature.path} className="group">
                <Card className="h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6 space-y-4">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient}`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <div className="inline-flex items-center text-sm font-medium text-primary group-hover:gap-1 transition-all">
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <Badge variant="outline" className="inline-block">Impact</Badge>
              <h2 className="text-4xl lg:text-5xl font-bold">The Ocean Pollution Crisis</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Understanding the scale of the problem is the first step toward solution
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2">
                <CardContent className="p-6 text-center space-y-2">
                  <Globe2 className="w-10 h-10 text-blue-600 mx-auto" />
                  <div className="text-4xl font-bold">
                    <StatCounter end={8} suffix="M" />
                  </div>
                  <p className="text-sm text-muted-foreground">Tons of plastic enter oceans yearly</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="p-6 text-center space-y-2">
                  <Fish className="w-10 h-10 text-red-600 mx-auto" />
                  <div className="text-4xl font-bold">
                    <StatCounter end={100} suffix="K+" />
                  </div>
                  <p className="text-sm text-muted-foreground">Marine animals affected annually</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="p-6 text-center space-y-2">
                  <Recycle className="w-10 h-10 text-orange-600 mx-auto" />
                  <div className="text-4xl font-bold">
                    <StatCounter end={9} suffix="%" />
                  </div>
                  <p className="text-sm text-muted-foreground">Of plastic ever made gets recycled</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="p-6 text-center space-y-2">
                  <TrendingUp className="w-10 h-10 text-emerald-600 mx-auto" />
                  <div className="text-4xl font-bold">
                    <StatCounter end={450} />
                  </div>
                  <p className="text-sm text-muted-foreground">Years for plastic to decompose</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-2 overflow-hidden">
            <CardContent className="p-12 text-center space-y-6 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10" />
              <div className="relative z-10 space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold">Ready to Make a Difference?</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Start your journey toward ocean conservation today. Calculate your impact, 
                  discover alternatives, and join the movement.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button asChild size="lg">
                    <Link to="/calculator">
                      Calculate Your Impact
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/chat">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Chat with AI
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
