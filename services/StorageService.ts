import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserData {
  name?: string;
  location?: string;
  language?: string;
  farmSize?: string;
  experience?: string;
  cropsGrown?: string[];
  phoneNumber?: string;
}

interface CropRecommendation {
  id: number;
  crop: string;
  timestamp: number;
  conditions: any;
}

export class StorageService {
  private static USER_DATA_KEY = 'user_data';
  private static RECOMMENDATIONS_KEY = 'crop_recommendations';
  private static DISEASE_HISTORY_KEY = 'disease_history';
  private static MARKET_DATA_KEY = 'market_data_cache';

  // User Data Methods
  static async saveUserData(userData: UserData): Promise<void> {
    try {
      await AsyncStorage.setItem(this.USER_DATA_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user data:', error);
      throw error;
    }
  }

  static async getUserData(): Promise<UserData | null> {
    try {
      const data = await AsyncStorage.getItem(this.USER_DATA_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  }

  static async clearUserData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.USER_DATA_KEY);
    } catch (error) {
      console.error('Error clearing user data:', error);
      throw error;
    }
  }

  // Recommendations Cache
  static async saveCropRecommendations(recommendations: CropRecommendation[]): Promise<void> {
    try {
      const data = {
        recommendations,
        timestamp: Date.now()
      };
      await AsyncStorage.setItem(this.RECOMMENDATIONS_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving crop recommendations:', error);
      throw error;
    }
  }

  static async getCropRecommendations(): Promise<CropRecommendation[] | null> {
    try {
      const data = await AsyncStorage.getItem(this.RECOMMENDATIONS_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        // Check if cache is still valid (24 hours)
        if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
          return parsed.recommendations;
        }
      }
      return null;
    } catch (error) {
      console.error('Error getting crop recommendations:', error);
      return null;
    }
  }

  // Disease History
  static async saveDiseaseAnalysis(analysis: any): Promise<void> {
    try {
      const existing = await this.getDiseaseHistory();
      const updated = [
        { ...analysis, timestamp: Date.now() },
        ...(existing || [])
      ].slice(0, 50); // Keep only last 50 records
      
      await AsyncStorage.setItem(this.DISEASE_HISTORY_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving disease analysis:', error);
      throw error;
    }
  }

  static async getDiseaseHistory(): Promise<any[] | null> {
    try {
      const data = await AsyncStorage.getItem(this.DISEASE_HISTORY_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting disease history:', error);
      return null;
    }
  }

  // Market Data Cache
  static async saveMarketData(marketData: any): Promise<void> {
    try {
      const data = {
        data: marketData,
        timestamp: Date.now()
      };
      await AsyncStorage.setItem(this.MARKET_DATA_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving market data:', error);
      throw error;
    }
  }

  static async getMarketData(): Promise<any | null> {
    try {
      const data = await AsyncStorage.getItem(this.MARKET_DATA_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        // Check if cache is still valid (1 hour)
        if (Date.now() - parsed.timestamp < 60 * 60 * 1000) {
          return parsed.data;
        }
      }
      return null;
    } catch (error) {
      console.error('Error getting market data:', error);
      return null;
    }
  }

  // General utility methods
  static async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        this.USER_DATA_KEY,
        this.RECOMMENDATIONS_KEY,
        this.DISEASE_HISTORY_KEY,
        this.MARKET_DATA_KEY
      ]);
    } catch (error) {
      console.error('Error clearing all data:', error);
      throw error;
    }
  }

  static async getStorageInfo(): Promise<{ keys: string[]; size: number }> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      let totalSize = 0;
      
      for (const key of keys) {
        const value = await AsyncStorage.getItem(key);
        if (value) {
          totalSize += value.length;
        }
      }
      
      return { keys, size: totalSize };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return { keys: [], size: 0 };
    }
  }
}