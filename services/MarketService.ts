import { StorageService } from './StorageService';

interface MarketPrice {
  id: number;
  crop: string;
  localName: string;
  currentPrice: number;
  previousPrice: number;
  change: number;
  unit: string;
  market: string;
  lastUpdated: string;
  demand: 'high' | 'medium' | 'low';
}

export class MarketService {
  private static API_BASE_URL = 'https://api.agrimarket.example.com'; // Simulated API

  static async getLatestPrices(): Promise<MarketPrice[]> {
    try {
      // Check cache first
      const cachedData = await StorageService.getMarketData();
      if (cachedData) {
        return cachedData;
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Generate realistic market data
      const marketData: MarketPrice[] = [
        {
          id: 1,
          crop: 'Rice',
          localName: 'चावल',
          currentPrice: 2400 + Math.floor(Math.random() * 100) - 50,
          previousPrice: 2350,
          change: Math.round((Math.random() - 0.5) * 10 * 100) / 100,
          unit: 'quintal',
          market: 'APMC Bengaluru',
          lastUpdated: this.getRandomUpdateTime(),
          demand: this.getRandomDemand()
        },
        {
          id: 2,
          crop: 'Wheat',
          localName: 'गेहूं',
          currentPrice: 2125 + Math.floor(Math.random() * 80) - 40,
          previousPrice: 2140,
          change: Math.round((Math.random() - 0.5) * 8 * 100) / 100,
          unit: 'quintal',
          market: 'Mandi Mysuru',
          lastUpdated: this.getRandomUpdateTime(),
          demand: this.getRandomDemand()
        },
        {
          id: 3,
          crop: 'Sugarcane',
          localName: 'गन्ना',
          currentPrice: 340 + Math.floor(Math.random() * 20) - 10,
          previousPrice: 335,
          change: Math.round((Math.random() - 0.3) * 5 * 100) / 100,
          unit: 'quintal',
          market: 'Sugar Mill Mandya',
          lastUpdated: this.getRandomUpdateTime(),
          demand: 'high'
        },
        {
          id: 4,
          crop: 'Tomato',
          localName: 'टमाटर',
          currentPrice: 1200 + Math.floor(Math.random() * 400) - 200,
          previousPrice: 1500,
          change: Math.round((Math.random() - 0.7) * 30 * 100) / 100,
          unit: 'quintal',
          market: 'Vegetable Market Hassan',
          lastUpdated: this.getRandomUpdateTime(),
          demand: this.getRandomDemand()
        },
        {
          id: 5,
          crop: 'Onion',
          localName: 'प्याज',
          currentPrice: 800 + Math.floor(Math.random() * 200) - 100,
          previousPrice: 750,
          change: Math.round((Math.random() - 0.4) * 15 * 100) / 100,
          unit: 'quintal',
          market: 'APMC Bangalore',
          lastUpdated: this.getRandomUpdateTime(),
          demand: this.getRandomDemand()
        }
      ];

      // Calculate change percentage
      marketData.forEach(item => {
        item.change = Math.round(((item.currentPrice - item.previousPrice) / item.previousPrice) * 100 * 100) / 100;
      });

      // Cache the data
      await StorageService.saveMarketData(marketData);

      return marketData;
    } catch (error) {
      console.error('Error fetching market prices:', error);
      
      // Return cached data if available
      const cachedData = await StorageService.getMarketData();
      if (cachedData) {
        return cachedData;
      }
      
      throw error;
    }
  }

  static async getPriceHistory(cropId: number, days: number = 30): Promise<any[]> {
    try {
      // Simulate price history data
      const history = [];
      const today = new Date();
      
      for (let i = days; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        history.push({
          date: date.toISOString().split('T')[0],
          price: 2000 + Math.random() * 500,
          volume: Math.floor(Math.random() * 1000) + 100
        });
      }
      
      return history;
    } catch (error) {
      console.error('Error fetching price history:', error);
      throw error;
    }
  }

  static async getNearbyMandis(location: string): Promise<any[]> {
    try {
      // Simulate nearby mandis data
      return [
        {
          id: 1,
          name: 'APMC Bengaluru',
          distance: '12 km',
          contactNumber: '+91 80 2234 5678',
          operatingHours: '6:00 AM - 2:00 PM',
          specialties: ['Rice', 'Wheat', 'Pulses'],
          averagePrice: 2200,
          facilities: ['Storage', 'Grading', 'Packaging']
        },
        {
          id: 2,
          name: 'Mandi Mysuru',
          distance: '45 km',
          contactNumber: '+91 821 234 5678',
          operatingHours: '5:30 AM - 1:00 PM',
          specialties: ['Sugarcane', 'Coconut', 'Areca'],
          averagePrice: 1800,
          facilities: ['Storage', 'Transportation']
        },
        {
          id: 3,
          name: 'Vegetable Market Hassan',
          distance: '38 km',
          contactNumber: '+91 8172 234567',
          operatingHours: '4:00 AM - 12:00 PM',
          specialties: ['Tomato', 'Onion', 'Potato'],
          averagePrice: 900,
          facilities: ['Cold Storage', 'Quick Sale']
        }
      ];
    } catch (error) {
      console.error('Error fetching nearby mandis:', error);
      throw error;
    }
  }

  static async getMarketTrends(): Promise<any> {
    try {
      return {
        trending: [
          { crop: 'Rice', trend: 'up', change: 5.2 },
          { crop: 'Wheat', trend: 'stable', change: 0.8 },
          { crop: 'Sugarcane', trend: 'up', change: 3.1 }
        ],
        alerts: [
          {
            type: 'price_drop',
            crop: 'Tomato',
            message: 'Tomato prices dropped 20% due to oversupply',
            severity: 'medium'
          },
          {
            type: 'demand_increase',
            crop: 'Rice',
            message: 'Rice demand expected to rise next month',
            severity: 'low'
          }
        ],
        forecast: {
          nextWeek: 'Stable prices expected for grains',
          nextMonth: 'Vegetable prices may fluctuate due to weather'
        }
      };
    } catch (error) {
      console.error('Error fetching market trends:', error);
      throw error;
    }
  }

  private static getRandomUpdateTime(): string {
    const times = ['30 mins ago', '1 hour ago', '2 hours ago', '3 hours ago'];
    return times[Math.floor(Math.random() * times.length)];
  }

  private static getRandomDemand(): 'high' | 'medium' | 'low' {
    const demands: ('high' | 'medium' | 'low')[] = ['high', 'medium', 'low'];
    return demands[Math.floor(Math.random() * demands.length)];
  }

  static async searchCrops(query: string): Promise<MarketPrice[]> {
    try {
      const allPrices = await this.getLatestPrices();
      return allPrices.filter(price => 
        price.crop.toLowerCase().includes(query.toLowerCase()) ||
        price.localName.includes(query)
      );
    } catch (error) {
      console.error('Error searching crops:', error);
      throw error;
    }
  }

  static async getSeasonalTrends(season: string): Promise<any> {
    try {
      const seasonalData = {
        kharif: {
          highDemand: ['Rice', 'Cotton', 'Sugarcane'],
          lowDemand: ['Wheat', 'Barley'],
          tips: ['Focus on monsoon crops', 'Prepare for high humidity diseases']
        },
        rabi: {
          highDemand: ['Wheat', 'Barley', 'Mustard'],
          lowDemand: ['Rice', 'Cotton'],
          tips: ['Winter crops are in season', 'Monitor for frost damage']
        }
      };

      return seasonalData[season as keyof typeof seasonalData] || seasonalData.kharif;
    } catch (error) {
      console.error('Error fetching seasonal trends:', error);
      throw error;
    }
  }
}