import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Search, 
  MapPin, 
  Droplets, 
  Thermometer,
  DollarSign,
  Leaf,
  TrendingUp,
  Shield
} from 'lucide-react-native';
import { CropRecommendationCard } from '@/components/CropRecommendationCard';
import { SoilDataCard } from '@/components/SoilDataCard';
import { AIService } from '@/services/AIService';
import { LanguageService } from '@/services/LanguageService';

export default function RecommendationsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isLoading, setIsLoading] = useState(false);
  const [soilData, setSoilData] = useState({
    pH: 6.8,
    nitrogen: 45,
    phosphorus: 38,
    potassium: 42,
    moisture: 65,
    temperature: 28
  });
  const [recommendations, setRecommendations] = useState([
    {
      id: 1,
      name: 'Rice',
      localName: 'चावल',
      suitability: 92,
      expectedYield: '4.2 tons/acre',
      profitability: 85,
      sustainability: 78,
      season: 'Kharif',
      reasons: [
        'High soil moisture content (65%) is ideal',
        'pH level (6.8) is perfect for rice cultivation',
        'Current market price is favorable'
      ],
      marketPrice: '₹2,400/quintal',
      demandTrend: 'stable'
    },
    {
      id: 2,
      name: 'Sugarcane',
      localName: 'गन्ना',
      suitability: 88,
      expectedYield: '65 tons/acre',
      profitability: 92,
      sustainability: 65,
      season: 'Year-round',
      reasons: [
        'High nitrogen content (45%) supports growth',
        'Excellent market demand in your region',
        'Long-term profitable crop'
      ],
      marketPrice: '₹340/quintal',
      demandTrend: 'rising'
    },
    {
      id: 3,
      name: 'Wheat',
      localName: 'गेहूं',
      suitability: 76,
      expectedYield: '2.8 tons/acre',
      profitability: 72,
      sustainability: 85,
      season: 'Rabi',
      reasons: [
        'Good potassium levels support grain development',
        'Suitable for crop rotation after rice',
        'Sustainable farming practices compatible'
      ],
      marketPrice: '₹2,125/quintal',
      demandTrend: 'stable'
    }
  ]);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newRecommendations = await AIService.getCropRecommendations(soilData);
      setRecommendations(newRecommendations);
      
      Alert.alert(
        LanguageService.getText('recommendationsUpdated', currentLanguage),
        LanguageService.getText('recommendationsDescription', currentLanguage)
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to get recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredRecommendations = recommendations.filter(crop =>
    crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    crop.localName.includes(searchQuery)
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {LanguageService.getText('cropRecommendations', currentLanguage)}
          </Text>
          <Text style={styles.subtitle}>
            {LanguageService.getText('aiPoweredSuggestions', currentLanguage)}
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder={LanguageService.getText('searchCrops', currentLanguage)}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Soil Data */}
        <SoilDataCard soilData={soilData} language={currentLanguage} />

        {/* Get Recommendations Button */}
        <TouchableOpacity
          style={styles.recommendButton}
          onPress={handleGetRecommendations}
          disabled={isLoading}
        >
          <Leaf size={20} color="white" />
          <Text style={styles.recommendButtonText}>
            {isLoading ? 
              LanguageService.getText('analyzing', currentLanguage) :
              LanguageService.getText('getRecommendations', currentLanguage)
            }
          </Text>
        </TouchableOpacity>

        {/* Recommendations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getText('topRecommendations', currentLanguage)}
          </Text>
          
          {filteredRecommendations.map((crop, index) => (
            <CropRecommendationCard
              key={crop.id}
              crop={crop}
              rank={index + 1}
              language={currentLanguage}
            />
          ))}
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>
            {LanguageService.getText('howItWorks', currentLanguage)}
          </Text>
          <View style={styles.infoPoint}>
            <Shield size={16} color="#22C55E" />
            <Text style={styles.infoText}>
              {LanguageService.getText('aiAnalysisInfo', currentLanguage)}
            </Text>
          </View>
          <View style={styles.infoPoint}>
            <TrendingUp size={16} color="#3B82F6" />
            <Text style={styles.infoText}>
              {LanguageService.getText('marketDataInfo', currentLanguage)}
            </Text>
          </View>
          <View style={styles.infoPoint}>
            <Leaf size={16} color="#10B981" />
            <Text style={styles.infoText}>
              {LanguageService.getText('sustainabilityInfo', currentLanguage)}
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
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#1F2937',
  },
  recommendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22C55E',
    marginHorizontal: 20,
    marginBottom: 25,
    paddingVertical: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  recommendButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#F0F9F0',
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  infoPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#4B5563',
    marginLeft: 8,
    flex: 1,
  },
});