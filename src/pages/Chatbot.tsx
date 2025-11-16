import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Waves, Send, Bot, User, Sparkles, HelpCircle } from 'lucide-react';
import { callChatbot } from '@/lib/api';

interface Message {
  from: 'user' | 'bot';
  text: string;
  timestamp: Date;
  id: string;
  suggestedQuestions?: string[];
}

const Chatbot = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Auto-focus input and add welcome message on mount
  useEffect(() => {
    inputRef.current?.focus();
    // Add welcome message from bot
    const welcomeMsg: Message = {
      from: 'bot',
      text: 'Hello! I\'m your OceanGuardian AI assistant. I can help you learn about ocean pollution hotspots, sustainable alternatives, cleanup initiatives, and marine conservation. What would you like to explore today?',
      timestamp: new Date(),
      id: 'welcome-' + Date.now(),
      suggestedQuestions: [
        "What are the top 5 most polluted oceans?",
        "How does plastic affect marine life?",
        "What can I do to help reduce ocean pollution?"
      ]
    };
    setMessages([welcomeMsg]);
  }, []);

  // Generate contextual follow-up questions based on bot response
  const generateFollowUpQuestions = (botResponse: string, userQuestion: string): string[] => {
    const response = botResponse.toLowerCase();
    const question = userQuestion.toLowerCase();
    
    // Context-aware suggestions based on keywords
    if (response.includes('pollution') || response.includes('plastic')) {
      return [
        "What are the main sources of ocean plastic?",
        "How long does plastic take to decompose in the ocean?",
        "Which countries contribute most to ocean pollution?"
      ];
    }
    
    if (response.includes('marine life') || response.includes('animals') || response.includes('species')) {
      return [
        "How many marine species are endangered due to pollution?",
        "What happens when animals ingest plastic?",
        "Which marine animals are most affected?"
      ];
    }
    
    if (response.includes('cleanup') || response.includes('solution') || response.includes('initiative')) {
      return [
        "What are the most effective ocean cleanup technologies?",
        "How can I volunteer for beach cleanups?",
        "What companies are leading ocean conservation?"
      ];
    }
    
    if (response.includes('microplastic') || response.includes('micro-plastic')) {
      return [
        "Where do microplastics come from?",
        "Are microplastics in our food?",
        "How can we remove microplastics from the ocean?"
      ];
    }
    
    if (response.includes('alternative') || response.includes('sustainable') || response.includes('replace')) {
      return [
        "What are the best plastic-free products?",
        "How much do sustainable alternatives cost?",
        "Which materials are truly biodegradable?"
      ];
    }
    
    if (response.includes('garbage patch') || response.includes('pacific') || response.includes('atlantic')) {
      return [
        "How big is the Great Pacific Garbage Patch?",
        "Can we clean up the garbage patches?",
        "How do ocean currents create garbage patches?"
      ];
    }
    
    // Default suggestions
    return [
      "Tell me more about this topic",
      "What are some solutions to this problem?",
      "How does this affect humans?"
    ];
  };

  const send = async () => {
    if (!input.trim()) return;
    
    const text = input.trim();
    const userMsg: Message = {
      from: 'user',
      text,
      timestamp: new Date(),
      id: 'user-' + Date.now()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    
    try {
      // Pass conversation context to the API
      const contextMessages = messages.map(msg => ({ from: msg.from, text: msg.text }));
      const reply = await callChatbot(text, contextMessages);
      
      // Generate follow-up questions
      const followUpQuestions = generateFollowUpQuestions(reply, text);
      
      const botMsg: Message = {
        from: 'bot',
        text: reply,
        timestamp: new Date(),
        id: 'bot-' + Date.now(),
        suggestedQuestions: followUpQuestions
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      const errorMsg: Message = {
        from: 'bot',
        text: 'Sorry, I encountered an issue processing your request. Please try again or ask me something else about ocean conservation.',
        timestamp: new Date(),
        id: 'error-' + Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const quickPrompts = [
    "What are the major ocean pollution hotspots?",
    "How can I reduce plastic waste?",
    "Tell me about marine life impact",
    "Sustainable alternatives to plastic"
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <Card className="mb-6 border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-12 h-12 border-2 border-primary">
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
                      <Bot className="w-6 h-6" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                </div>
                <div>
                  <CardTitle className="text-2xl">OceanGuardian AI</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">Your marine conservation assistant</p>
                </div>
              </div>
              <Badge variant="secondary" className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Online
              </Badge>
            </div>
          </CardHeader>
        </Card>

        {/* Chat Interface */}
        <Card className="border-2">
          <CardContent className="p-0">
            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.from === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <Avatar className="w-8 h-8 shrink-0 border">
                    <AvatarFallback className={msg.from === 'user' ? 'bg-muted' : 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white'}>
                      {msg.from === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </AvatarFallback>
                  </Avatar>

                  {/* Message Bubble */}
                  <div className={`flex flex-col ${msg.from === 'user' ? 'items-end' : 'items-start'} max-w-[80%]`}>
                    <div className={`rounded-lg px-4 py-2 ${
                      msg.from === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    </div>
                    <span className="text-xs text-muted-foreground mt-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    
                    {/* Suggested Follow-up Questions */}
                    {msg.from === 'bot' && msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                      <div className="mt-3 space-y-2 w-full animate-fade-in">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <HelpCircle className="w-3 h-3" />
                          <span>You might also ask:</span>
                        </div>
                        <div className="flex flex-col gap-2">
                          {msg.suggestedQuestions.map((question, idx) => (
                            <Button
                              key={idx}
                              variant="outline"
                              size="sm"
                              className="text-xs h-auto py-2 px-3 justify-start text-left hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105"
                              onClick={() => setInput(question)}
                              style={{ animationDelay: `${idx * 100}ms` }}
                            >
                              <Sparkles className="w-3 h-3 mr-2 flex-shrink-0" />
                              <span className="line-clamp-2">{question}</span>
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {loading && (
                <div className="flex gap-3">
                  <Avatar className="w-8 h-8 shrink-0 border">
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-lg px-4 py-2">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <Separator />

            {/* Quick Prompts */}
            {messages.length <= 1 && !loading && (
              <div className="p-4 bg-muted/50">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Quick questions</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt, i) => (
                    <Badge
                      key={i}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-1"
                      onClick={() => setInput(prompt)}
                    >
                      {prompt}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-muted/30">
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <Input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me about ocean conservation..."
                    className="min-h-[44px]"
                    disabled={loading}
                  />
                </div>
                <Button
                  onClick={send}
                  disabled={loading || !input.trim()}
                  size="icon"
                  className="h-11 w-11 shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Press Enter to send, Shift + Enter for new line
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Chatbot;

