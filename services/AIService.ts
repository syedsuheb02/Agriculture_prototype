import { StorageService } from './StorageService';

interface SoilData {
  pH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
  temperature: number;
}

interface CropRecommendation {
  id: number;
  name: string;
  localName: string;
  suitability: number;
  expectedYield: string;
  profitability: number;
  sustainability: number;
  season: string;
  reasons: string[];
  marketPrice: string;
  demandTrend: string;
}

interface DiseaseAnalysis {
  diseaseDetected: boolean;
  diseaseName?: string;
  confidence: number;
  severity?: 'mild' | 'moderate' | 'severe';
  description: string;
  treatments: string[];
  preventions: string[];
  organicSolutions: string[];
}

export class AIService {
  // Simulate AI crop recommendation based on soil data
  static async getCropRecommendations(soilData: SoilData): Promise<CropRecommendation[]> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate recommendations based on soil conditions
      const recommendations: CropRecommendation[] = [];
      
      // Rice recommendation logic
      if (soilData.moisture > 60 && soilData.pH >= 6.0 && soilData.pH <= 7.5) {
        recommendations.push({
          id: 1,
          name: 'Rice',
          localName: 'चावल',
          suitability: 92,
          expectedYield: '4.2 tons/acre',
          profitability: 85,
          sustainability: 78,
          season: 'Kharif',
          reasons: [
            `High soil moisture content (${soilData.moisture}%) is ideal for rice`,
            `pH level (${soilData.pH}) is perfect for rice cultivation`,
            'Current market demand is high in your region'
          ],
          marketPrice: '₹2,400/quintal',
          demandTrend: 'stable'
        });
      }

      // Wheat recommendation logic
      if (soilData.pH >= 6.0 && soilData.pH <= 7.5 && soilData.nitrogen > 30) {
        recommendations.push({
          id: 2,
          name: 'Wheat',
          localName: 'गेहूं',
          suitability: 88,
          expectedYield: '2.8 tons/acre',
          profitability: 75,
          sustainability: 85,
          season: 'Rabi',
          reasons: [
            `Good nitrogen levels (${soilData.nitrogen}%) support wheat growth`,
            'Suitable for crop rotation practices',
            'High sustainability score for organic farming'
          ],
          marketPrice: '₹2,125/quintal',
          demandTrend: 'rising'
        });
      }

      // Sugarcane recommendation logic
      if (soilData.moisture > 50 && soilData.temperature > 25) {
        recommendations.push({
          id: 3,
          name: 'Sugarcane',
          localName: 'गन्ना',
          suitability: 85,
          expectedYield: '65 tons/acre',
          profitability: 92,
          sustainability: 65,
          season: 'Year-round',
          reasons: [
            `High temperature (${soilData.temperature}°C) suitable for growth`,
            'Excellent market demand and pricing',
            'Long-term profitable crop option'
          ],
          marketPrice: '₹340/quintal',
          demandTrend: 'rising'
        });
      }

      // Sort by suitability score
      recommendations.sort((a, b) => b.suitability - a.suitability);

      // Cache the recommendations
      await StorageService.saveCropRecommendations(recommendations);

      return recommendations.slice(0, 5); // Return top 5 recommendations
    } catch (error) {
      console.error('Error generating crop recommendations:', error);
      
      // Return cached recommendations if available
      const cached = await StorageService.getCropRecommendations();
      if (cached) {
        return cached;
      }
      
      throw error;
    }
  }

  // Simulate AI disease detection from plant image
  static async analyzePlantDisease(imageUri: string): Promise<DiseaseAnalysis> {
    try {
      // Simulate processing time for AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Simulate different disease detection scenarios
      const scenarios = [
        {
          diseaseDetected: true,
          diseaseName: 'Leaf Blight',
          confidence: 87,
          severity: 'moderate' as const,
          description: 'Bacterial leaf blight detected on rice plant. This disease causes lesions on leaves and can reduce yield if not treated promptly.',
          treatments: [
            'Apply copper-based bactericide spray',
            'Remove and destroy infected plant parts',
            'Ensure proper field drainage',
            'Use certified disease-free seeds next season'
          ],
          preventions: [
            'Maintain proper plant spacing',
            'Avoid overhead watering during humid conditions',
            'Practice crop rotation with non-host plants',
            'Apply balanced fertilization'
          ],
          organicSolutions: [
            'Spray neem oil solution (10ml per liter of water)',
            'Use turmeric powder mixed with water as natural fungicide'
          ]
        },
        {
          diseaseDetected: true,
          diseaseName: 'Powdery Mildew',
          confidence: 92,
          severity: 'mild' as const,
          description: 'Early stage powdery mildew infection detected. White powdery patches visible on leaf surfaces.',
          treatments: [
            'Apply sulfur-based fungicide',
            'Improve air circulation around plants',
            'Remove affected leaves immediately'
          ],
          preventions: [
            'Avoid overcrowding of plants',
            'Water at soil level, not on leaves',
            'Ensure adequate sunlight exposure'
          ],
          organicSolutions: [
            'Spray baking soda solution (1 tsp per liter)',
            'Apply milk spray (1 part milk, 9 parts water)'
          ]
        },
        {
          diseaseDetected: false,
          confidence: 94,
          description: 'Your plant appears healthy! No diseases detected. Continue with regular care and monitoring.',
          treatments: [],
          preventions: [
            'Continue regular watering schedule',
            'Maintain soil fertility with organic compost',
            'Monitor plants weekly for any changes',
            'Practice good field hygiene'
          ],
          organicSolutions: []
        }
      ];

      // Randomly select a scenario (in real app, this would be actual AI analysis)
      const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
      
      // Save analysis to history
      await StorageService.saveDiseaseAnalysis({
        ...randomScenario,
        imageUri,
        timestamp: Date.now()
      });

      return randomScenario;
    } catch (error) {
      console.error('Error analyzing plant disease:', error);
      throw error;
    }
  }

  // Get weather-based farming recommendations
  static getWeatherBasedTips(weatherData: any): string[] {
    const tips: string[] = [];
    
    if (weatherData.humidity > 80) {
      tips.push('High humidity detected. Watch for fungal diseases and ensure good air circulation.');
    }
    
    if (weatherData.temperature > 35) {
      tips.push('Hot weather conditions. Increase watering frequency and consider shade nets.');
    }
    
    if (weatherData.rainfall < 5) {
      tips.push('Low rainfall this week. Consider irrigation planning for your crops.');
    }
    
    return tips;
  }

  // Simulate yield prediction based on various factors
  static async predictYield(cropType: string, conditions: any): Promise<number> {
    // Simulate AI model processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simple yield prediction logic (in real app, this would be ML model)
    let baseYield = 100;
    
    // Adjust based on soil conditions
    if (conditions.soilHealth > 80) baseYield *= 1.2;
    else if (conditions.soilHealth < 50) baseYield *= 0.8;
    
    // Adjust based on weather
    if (conditions.weatherScore > 75) baseYield *= 1.15;
    else if (conditions.weatherScore < 40) baseYield *= 0.7;
    
    // Add some randomness for realism
    baseYield += (Math.random() - 0.5) * 20;
    
    return Math.round(baseYield);
  }

  // Get personalized farming calendar
  static generateFarmingCalendar(location: string, crops: string[]): any[] {
    const calendar = [
      {
        month: 'January',
        activities: ['Prepare fields for Rabi harvest', 'Plan for summer crops']
      },
      {
        month: 'February', 
        activities: ['Harvest wheat and barley', 'Prepare for summer vegetable planting']
      },
      {
        month: 'March',
        activities: ['Plant summer vegetables', 'Complete Rabi harvest']
      },
      // Add more months as needed
    ];
    
    return calendar;
  }
}