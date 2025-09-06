import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Mic, 
  MicOff, 
  Sun, 
  Cloud, 
  Droplets, 
  Thermometer,
  MapPin,
  Leaf
} from 'lucide-react-native';
import * as Speech from 'expo-speech';
import { WeatherCard } from '@/components/WeatherCard';
import { QuickActionCard } from '@/components/QuickActionCard';
import { LanguageService } from '@/services/LanguageService';
import { StorageService } from '@/services/StorageService';
import { VoiceService } from '@/services/VoiceService';

export default function HomeScreen() {
  const [isListening, setIsListening] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [weatherData, setWeatherData] = useState({
    temperature: 28,
    humidity: 65,
    rainfall: 12,
    conditions: 'Partly Cloudy'
  });
  const [location, setLocation] = useState('Bengaluru, Karnataka');
  const [userName, setUserName] = useState('Farmer');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await StorageService.getUserData();
      if (userData) {
        setUserName(userData.name || 'Farmer');
        setCurrentLanguage(userData.language || 'en');
        setLocation(userData.location || 'Bengaluru, Karnataka');
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleVoiceInput = async () => {
    if (isListening) {
      setIsListening(false);
      // Stop listening
      return;
    }

    try {
      setIsListening(true);
      const result = await VoiceService.startListening();
      
      if (result) {
        Alert.alert(
          LanguageService.getText('voiceInput', currentLanguage),
          `${LanguageService.getText('youSaid', currentLanguage)}: "${result}"`
        );
        
        // Process voice command
        await processVoiceCommand(result);
      }
    } catch (error) {
      Alert.alert('Error', 'Voice recognition failed. Please try again.');
    } finally {
      setIsListening(false);
    }
  };

  const processVoiceCommand = async (command: string) => {
    const lowerCommand = command.toLowerCase();
    
    if (lowerCommand.includes('weather') || lowerCommand.includes('मौसम')) {
      const weatherText = `Today's weather in ${location}: ${weatherData.temperature}°C, ${weatherData.conditions}, ${weatherData.humidity}% humidity`;
      Speech.speak(weatherText);
    } else if (lowerCommand.includes('crop') || lowerCommand.includes('फसल')) {
      Speech.speak('Opening crop recommendations for you');
    } else {
      Speech.speak('I can help you with weather, crop recommendations, and disease detection');
    }
  };

  const quickActions = [
    {
      title: LanguageService.getText('cropRecommendation', currentLanguage),
      subtitle: LanguageService.getText('getAiRecommendations', currentLanguage),
      icon: <Leaf size={24} color="#22C55E" />,
      action: () => {
        // Navigate to recommendations
      }
    },
    {
      title: LanguageService.getText('diseaseDetection', currentLanguage),
      subtitle: LanguageService.getText('scanCropImages', currentLanguage),
      icon: <Sun size={24} color="#F59E0B" />,
      action: () => {
        // Navigate to disease detection
      }
    },
    {
      title: LanguageService.getText('marketPrices', currentLanguage),
      subtitle: LanguageService.getText('checkLatestPrices', currentLanguage),
      icon: <TrendingUp size={24} color="#3B82F6" />,
      action: () => {
        // Navigate to market prices
      }
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              {LanguageService.getText('goodMorning', currentLanguage)}
            </Text>
            <Text style={styles.userName}>{userName}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.micButton, isListening && styles.micActive]}
            onPress={handleVoiceInput}
          >
            {isListening ? (
              <MicOff size={24} color="white" />
            ) : (
              <Mic size={24} color="white" />
            )}
          </TouchableOpacity>
        </View>

        {/* Location */}
        <View style={styles.locationContainer}>
          <MapPin size={16} color="#6B7280" />
          <Text style={styles.locationText}>{location}</Text>
        </View>

        {/* Weather Card */}
        <WeatherCard 
          temperature={weatherData.temperature}
          humidity={weatherData.humidity}
          rainfall={weatherData.rainfall}
          conditions={weatherData.conditions}
          language={currentLanguage}
        />

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getText('quickActions', currentLanguage)}
          </Text>
          
          {quickActions.map((action, index) => (
            <QuickActionCard
              key={index}
              title={action.title}
              subtitle={action.subtitle}
              icon={action.icon}
              onPress={action.action}
            />
          ))}
        </View>

        {/* Today's Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getText('todaysTips', currentLanguage)}
          </Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              {LanguageService.getText('todaysTipContent', currentLanguage)}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  greeting: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 2,
  },
  micButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  micActive: {
    backgroundColor: '#DC2626',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  locationText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  tipCard: {
    backgroundColor: '#FEF3C7',
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  tipText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
});