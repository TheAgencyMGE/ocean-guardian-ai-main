// API Configuration
export const API_KEYS = {
  GEMINI: import.meta.env.VITE_GEMINI_API_KEY,
  VISION: import.meta.env.VITE_VISION_API_KEY,
  MAPBOX: import.meta.env.VITE_MAPBOX_API_KEY
};

export interface DebrisClassification {
  itemName: string;
  category: string;
  oceanImpact: string;
  disposalMethod: string;
  confidence: number;
}

export interface ImpactCalculation {
  annualPlasticKg: number;
  seaAnimalsAffected: number;
  comparisonToAverage: number;
  microplasticContribution: string;
  recommendations: string[];
}

export interface SustainableAlternative {
  productName: string;
  material: string;
  environmentalBenefits: string;
  costDifference: string;
  whereToBuy: string;
  longevity: string;
}

// Enhanced Chat helper with context and personality
export async function callChatbot(prompt: string, context?: Array<{from: string, text: string}>): Promise<string> {
  try {
    let fullPrompt = `You are OceanGuardian AI, an expert marine conservation assistant with deep knowledge of ocean pollution, marine ecosystems, sustainability, and environmental science. 

Your personality:
- Passionate about ocean conservation
- Knowledgeable but approachable
- Professional and informative
- Provide actionable advice
- Stay positive and solution-focused
- Be concise but informative
- DO NOT use emojis in your responses

Focus areas:
- Ocean pollution hotspots and cleanup efforts
- Marine life impact and conservation
- Sustainable alternatives to plastic
- Individual and collective action
- Latest environmental research and initiatives

`;

    // Add conversation context if provided
    if (context && context.length > 0) {
      fullPrompt += '\nConversation history:\n';
      context.slice(-6).forEach(msg => { // Last 6 messages for context
        fullPrompt += `${msg.from === 'user' ? 'Human' : 'OceanGuardian'}: ${msg.text}\n`;
      });
      fullPrompt += '\n';
    }

    fullPrompt += `Human: ${prompt}\n\nOceanGuardian:`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEYS.GEMINI}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: fullPrompt }] }],
          generationConfig: { 
            temperature: 0.4, 
            maxOutputTokens: 400,
            topP: 0.8,
            topK: 40
          }
        })
      }
    );

    if (!response.ok) throw new Error('Chat API error');
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (text && text.trim()) {
      // Clean up the response and remove any emojis
      return text.trim().replace(/^OceanGuardian:\s*/i, '').replace(/[\u{1F300}-\u{1F9FF}]/gu, '');
    }
    
    throw new Error('Empty response');
  } catch (error) {
    console.error('Chatbot Error:', error);
    
    // Enhanced fallback responses based on keywords - no emojis
    const lowerPrompt = prompt.toLowerCase();
    if (lowerPrompt.includes('plastic') || lowerPrompt.includes('waste')) {
      return 'I can help you learn about plastic pollution. Over 8 million tons of plastic enter our oceans annually. I can suggest sustainable alternatives and reduction strategies. What specific plastic products are you curious about?';
    } else if (lowerPrompt.includes('fish') || lowerPrompt.includes('marine') || lowerPrompt.includes('sea life')) {
      return 'Marine life is incredibly vulnerable to ocean pollution. From microplastics in the food chain to ghost fishing nets, the impacts are severe. I can share specific conservation efforts and how you can help protect our ocean ecosystems.';
    } else if (lowerPrompt.includes('hotspot') || lowerPrompt.includes('pollution')) {
      return 'Ocean pollution hotspots are areas with concentrated debris, like the Great Pacific Garbage Patch. I can explain these areas, cleanup efforts, and prevention strategies. What would you like to know?';
    } else {
      return 'Hello! I\'m your OceanGuardian AI assistant, passionate about marine conservation. I can help you explore ocean pollution hotspots, learn about sustainable alternatives, understand marine ecosystem impacts, and discover how you can make a difference. What ocean topic interests you most?';
    }
  }
}

// Google Vision API - Object Detection
export async function detectObjects(imageBase64: string): Promise<any> {
  try {
    const response = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${API_KEYS.VISION}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requests: [{
            image: { content: imageBase64.split(',')[1] },
            features: [
              { type: 'OBJECT_LOCALIZATION', maxResults: 10 },
              { type: 'LABEL_DETECTION', maxResults: 10 }
            ]
          }]
        })
      }
    );

    if (!response.ok) throw new Error('Vision API error');
    return await response.json();
  } catch (error) {
    console.error('Vision API Error:', error);
    throw error;
  }
}

// Gemini API - Debris Classification
export async function classifyDebris(visionResults: any): Promise<DebrisClassification[]> {
  try {
    const objects = visionResults.responses[0]?.localizedObjectAnnotations || [];
    const labels = visionResults.responses[0]?.labelAnnotations || [];
    
    const detectedItems = [
      ...objects.map((obj: any) => obj.name),
      ...labels.slice(0, 5).map((label: any) => label.description)
    ].join(', ');

    const prompt = `Analyze these detected items from marine debris/beach litter: ${detectedItems}

Classify each relevant item into these categories: plastic bottles, fishing gear, microplastics, food wrappers, straws/utensils, or other debris.

For each item, provide:
1. Item name
2. Category
3. Brief ocean impact (one sentence)
4. Proper disposal method

Return ONLY valid JSON array format:
[{"itemName":"","category":"","oceanImpact":"","disposalMethod":"","confidence":0.95}]`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEYS.GEMINI}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4 }
        })
      }
    );

    if (!response.ok) throw new Error('Gemini API error');
    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;
    
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Gemini Classification Error:', error);
    throw error;
  }
}

// Gemini API - Impact Calculator
export async function calculateImpact(inputs: {
  waterBottles: number;
  takeoutContainers: number;
  groceryBags: number;
  strawsUtensils: number;
  otherPlastics: number;
}): Promise<ImpactCalculation> {
  try {
    const prompt = `Calculate the annual ocean pollution footprint for these weekly/monthly plastic consumption habits:
- Water bottles: ${inputs.waterBottles} per week
- Takeout containers: ${inputs.takeoutContainers} per month
- Grocery bags: ${inputs.groceryBags} per week
- Straws/utensils: ${inputs.strawsUtensils} per week
- Other single-use plastics: ${inputs.otherPlastics} per week

Provide:
1. Total kg of plastic waste per year
2. Number of sea animals potentially affected (estimate)
3. Comparison to average person (percentage - average is 100%)
4. Ocean microplastic contribution description
5. Five specific, actionable recommendations to reduce impact

Return ONLY valid JSON format:
{"annualPlasticKg":0,"seaAnimalsAffected":0,"comparisonToAverage":0,"microplasticContribution":"","recommendations":[]}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEYS.GEMINI}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3 }
        })
      }
    );

    if (!response.ok) throw new Error('Gemini API error');
    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Gemini Impact Error:', error);
    throw error;
  }
}

// Gemini API - Alternative Finder
export async function findAlternatives(product: string): Promise<SustainableAlternative[]> {
  try {
    const prompt = `For this plastic product: "${product}", suggest 4 sustainable alternatives.

For each alternative provide:
1. Product name/type
2. Material composition
3. Environmental benefits compared to plastic
4. Estimated cost difference (cheaper/similar/more expensive by X%)
5. Where to buy/find it
6. Longevity comparison (lasts X times longer)

Focus on practical, accessible alternatives.

Return ONLY valid JSON array format:
[{"productName":"","material":"","environmentalBenefits":"","costDifference":"","whereToBuy":"","longevity":""}]`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEYS.GEMINI}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.5 }
        })
      }
    );

    if (!response.ok) throw new Error('Gemini API error');
    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;
    
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Gemini Alternatives Error:', error);
    throw error;
  }
}
