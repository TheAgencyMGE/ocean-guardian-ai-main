// LocalStorage utilities for persistent data
const STORAGE_KEYS = {
  CLASSIFICATIONS: 'oceanGuardian_classifications',
  IMPACT_HISTORY: 'oceanGuardian_impactHistory',
  ECO_SWAPS: 'oceanGuardian_ecoSwaps',
  STATS: 'oceanGuardian_stats'
};

export interface StoredClassification {
  id: string;
  timestamp: number;
  imageUrl: string;
  results: any[];
  itemCount: number;
}

export interface ClassificationStats {
  totalItems: number;
  categoryBreakdown: { [key: string]: number };
  mostCommonCategory: string;
  totalSessions: number;
}

export interface StoredImpact {
  id: string;
  timestamp: number;
  inputs: any;
  results: any;
}

export interface StoredSwap {
  id: string;
  timestamp: number;
  originalProduct: string;
  alternatives: any[];
}

export interface Stats {
  totalClassifications: number;
  totalImpactCalculations: number;
  totalAlternativesSuggested: number;
  totalPlasticSavedKg: number;
}

// Get stats
export function getStats(): Stats {
  const stored = localStorage.getItem(STORAGE_KEYS.STATS);
  return stored ? JSON.parse(stored) : {
    totalClassifications: 0,
    totalImpactCalculations: 0,
    totalAlternativesSuggested: 0,
    totalPlasticSavedKg: 0
  };
}

// Update stats
export function updateStats(updates: Partial<Stats>) {
  const current = getStats();
  const updated = { ...current, ...updates };
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updated));
}

// Increment classification counter
export function incrementClassifications(count: number = 1) {
  const stats = getStats();
  updateStats({ totalClassifications: stats.totalClassifications + count });
}

// Add impact calculation
export function addImpactCalculation(plasticKg: number) {
  const stats = getStats();
  updateStats({
    totalImpactCalculations: stats.totalImpactCalculations + 1,
    totalPlasticSavedKg: stats.totalPlasticSavedKg + plasticKg
  });
}

// Increment alternatives counter
export function incrementAlternatives(count: number) {
  const stats = getStats();
  updateStats({ totalAlternativesSuggested: stats.totalAlternativesSuggested + count });
}

// Save classification
export function saveClassification(data: Omit<StoredClassification, 'id' | 'timestamp'>) {
  const stored = localStorage.getItem(STORAGE_KEYS.CLASSIFICATIONS);
  const classifications: StoredClassification[] = stored ? JSON.parse(stored) : [];
  
  const newClassification: StoredClassification = {
    id: `class_${Date.now()}`,
    timestamp: Date.now(),
    ...data
  };
  
  classifications.unshift(newClassification);
  // Keep only last 50
  if (classifications.length > 50) {
    classifications.pop();
  }
  
  localStorage.setItem(STORAGE_KEYS.CLASSIFICATIONS, JSON.stringify(classifications));
}

// Get all classifications
export function getClassifications(): StoredClassification[] {
  const stored = localStorage.getItem(STORAGE_KEYS.CLASSIFICATIONS);
  return stored ? JSON.parse(stored) : [];
}

// Get classification statistics
export function getClassificationStats(): ClassificationStats {
  const classifications = getClassifications();
  
  const categoryBreakdown: { [key: string]: number } = {};
  let totalItems = 0;
  
  classifications.forEach(classification => {
    classification.results.forEach((result: any) => {
      totalItems++;
      const category = result.category || 'Unknown';
      categoryBreakdown[category] = (categoryBreakdown[category] || 0) + 1;
    });
  });
  
  const mostCommonCategory = Object.entries(categoryBreakdown)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'None';
  
  return {
    totalItems,
    categoryBreakdown,
    mostCommonCategory,
    totalSessions: classifications.length
  };
}

// Save eco swap
export function saveEcoSwap(data: Omit<StoredSwap, 'id' | 'timestamp'>) {
  const stored = localStorage.getItem(STORAGE_KEYS.ECO_SWAPS);
  const swaps: StoredSwap[] = stored ? JSON.parse(stored) : [];
  
  const newSwap: StoredSwap = {
    id: `swap_${Date.now()}`,
    timestamp: Date.now(),
    ...data
  };
  
  swaps.unshift(newSwap);
  localStorage.setItem(STORAGE_KEYS.ECO_SWAPS, JSON.stringify(swaps));
}

// Get eco swaps
export function getEcoSwaps(): StoredSwap[] {
  const stored = localStorage.getItem(STORAGE_KEYS.ECO_SWAPS);
  return stored ? JSON.parse(stored) : [];
}

// Remove eco swap
export function removeEcoSwap(id: string) {
  const swaps = getEcoSwaps();
  const filtered = swaps.filter(swap => swap.id !== id);
  localStorage.setItem(STORAGE_KEYS.ECO_SWAPS, JSON.stringify(filtered));
}
