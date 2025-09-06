import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Sun, Cloud, Droplets, Thermometer } from 'lucide-react-native';
import { LanguageService } from '@/services/LanguageService';

interface WeatherCardProps {
  temperature: number;
  humidity: number;
  rainfall: number;
  conditions: string;
  language: string;
}

export function WeatherCard({ 
  temperature, 
  humidity, 
  rainfall, 
  conditions, 
  language 
}: WeatherCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {LanguageService.getText('todaysWeather', language)}
        </Text>
        <Sun size={24} color="#F59E0B" />
      </View>
      
      <View style={styles.weatherInfo}>
        <View style={styles.mainWeather}>
          <Text style={styles.temperature}>{temperature}°C</Text>
          <Text style={styles.conditions}>{conditions}</Text>
        </View>
        
        <View style={styles.weatherDetails}>
          <View style={styles.weatherItem}>
            <Thermometer size={16} color="#6B7280" />
            <Text style={styles.weatherLabel}>
              {LanguageService.getText('feels', language)}
            </Text>
            <Text style={styles.weatherValue}>{temperature + 2}°C</Text>
          </View>
          
          <View style={styles.weatherItem}>
            <Droplets size={16} color="#6B7280" />
            <Text style={styles.weatherLabel}>
              {LanguageService.getText('humidity', language)}
            </Text>
            <Text style={styles.weatherValue}>{humidity}%</Text>
          </View>
          
          <View style={styles.weatherItem}>
            <Cloud size={16} color="#6B7280" />
            <Text style={styles.weatherLabel}>
              {LanguageService.getText('rainfall', language)}
            </Text>
            <Text style={styles.weatherValue}>{rainfall}mm</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FEFCE8',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
  },
  weatherInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mainWeather: {
    alignItems: 'center',
  },
  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  conditions: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  weatherDetails: {
    flex: 1,
    marginLeft: 20,
  },
  weatherItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  weatherLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 5,
    flex: 1,
  },
  weatherValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
  },
});