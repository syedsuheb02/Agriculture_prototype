import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendingUp, TrendingDown, MapPin, Calendar, DollarSign, ChartBar as BarChart3, Truck } from 'lucide-react-native';
import { MarketPriceCard } from '@/components/MarketPriceCard';
import { MandiCard } from '@/components/MandiCard';
import { LanguageService } from '@/services/LanguageService';
import { MarketService } from '@/services/MarketService';

export default function MarketScreen() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [marketData, setMarketData] = useState([
    {
      id: 1,
      crop: 'Rice',
      localName: 'चावल',
      currentPrice: 2400,
      previousPrice: 2350,
      change: 2.1,
      unit: 'quintal',
      market: 'APMC Bengaluru',
      lastUpdated: '2 hours ago',
      demand: 'high'
    },
    {
      id: 2,
      crop: 'Wheat',
      localName: 'गेहूं',
      currentPrice: 2125,
      previousPrice: 2140,
      change: -0.7,
      unit: 'quintal',
      market: 'Mandi Mysuru',
      lastUpdated: '1 hour ago',
      demand: 'medium'
    },
    {
      id: 3,
      crop: 'Sugarcane',
      localName: 'गन्ना',
      currentPrice: 340,
      previousPrice: 335,
      change: 1.5,
      unit: 'quintal',
      market: 'Sugar Mill Mandya',
      lastUpdated: '3 hours ago',
      demand: 'high'
    },
    {
      id: 4,
      crop: 'Tomato',
      localName: 'टमाटर',
      currentPrice: 1200,
      previousPrice: 1500,
      change: -20.0,
      unit: 'quintal',
      market: 'Vegetable Market Hassan',
      lastUpdated: '30 mins ago',
      demand: 'low'
    }
  ]);

  const [nearbyMandis, setNearbyMandis] = useState([
    {
      id: 1,
      name: 'APMC Bengaluru',
      distance: '12 km',
      contactNumber: '+91 80 2234 5678',
      operatingHours: '6:00 AM - 2:00 PM',
      specialties: ['Rice', 'Wheat', 'Pulses']
    },
    {
      id: 2,
      name: 'Mandi Mysuru',
      distance: '45 km',
      contactNumber: '+91 821 234 5678',
      operatingHours: '5:30 AM - 1:00 PM',
      specialties: ['Sugarcane', 'Coconut', 'Areca']
    }
  ]);

  const categories = [
    { id: 'all', name: LanguageService.getText('allCrops', currentLanguage) },
    { id: 'grains', name: LanguageService.getText('grains', currentLanguage) },
    { id: 'vegetables', name: LanguageService.getText('vegetables', currentLanguage) },
    { id: 'fruits', name: LanguageService.getText('fruits', currentLanguage) }
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      const updatedData = await MarketService.getLatestPrices();
      setMarketData(updatedData || marketData);
    } catch (error) {
      console.error('Error refreshing market data:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const filteredMarketData = selectedCategory === 'all' 
    ? marketData 
    : marketData.filter(item => {
        // Simple categorization logic
        const grains = ['Rice', 'Wheat', 'Sugarcane'];
        const vegetables = ['Tomato', 'Onion', 'Potato'];
        
        if (selectedCategory === 'grains') return grains.includes(item.crop);
        if (selectedCategory === 'vegetables') return vegetables.includes(item.crop);
        return true;
      });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {LanguageService.getText('marketPrices', currentLanguage)}
          </Text>
          <Text style={styles.subtitle}>
            {LanguageService.getText('liveMarketData', currentLanguage)}
          </Text>
        </View>

        {/* Market Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <TrendingUp size={24} color="#22C55E" />
            <Text style={styles.summaryValue}>12</Text>
            <Text style={styles.summaryLabel}>
              {LanguageService.getText('pricesUp', currentLanguage)}
            </Text>
          </View>
          <View style={styles.summaryCard}>
            <TrendingDown size={24} color="#EF4444" />
            <Text style={styles.summaryValue}>5</Text>
            <Text style={styles.summaryLabel}>
              {LanguageService.getText('pricesDown', currentLanguage)}
            </Text>
          </View>
          <View style={styles.summaryCard}>
            <BarChart3 size={24} color="#3B82F6" />
            <Text style={styles.summaryValue}>3</Text>
            <Text style={styles.summaryLabel}>
              {LanguageService.getText('stable', currentLanguage)}
            </Text>
          </View>
        </View>

        {/* Category Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category.id && styles.categoryTextActive
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Price List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getText('todaysPrices', currentLanguage)}
          </Text>
          
          {filteredMarketData.map(item => (
            <MarketPriceCard
              key={item.id}
              data={item}
              language={currentLanguage}
            />
          ))}
        </View>

        {/* Nearby Mandis */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {LanguageService.getText('nearbyMandis', currentLanguage)}
            </Text>
            <MapPin size={20} color="#6B7280" />
          </View>
          
          {nearbyMandis.map(mandi => (
            <MandiCard
              key={mandi.id}
              mandi={mandi}
              language={currentLanguage}
            />
          ))}
        </View>

        {/* Market Insights */}
        <View style={styles.insightsSection}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getText('marketInsights', currentLanguage)}
          </Text>
          
          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <DollarSign size={20} color="#F59E0B" />
              <Text style={styles.insightTitle}>
                {LanguageService.getText('priceAlert', currentLanguage)}
              </Text>
            </View>
            <Text style={styles.insightText}>
              {LanguageService.getText('tomatoPriceAlert', currentLanguage)}
            </Text>
          </View>

          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <Truck size={20} color="#3B82F6" />
              <Text style={styles.insightTitle}>
                {LanguageService.getText('demandForecast', currentLanguage)}
              </Text>
            </View>
            <Text style={styles.insightText}>
              {LanguageService.getText('riceDemandForecast', currentLanguage)}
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
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  summaryCard: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 2,
  },
  categoryScroll: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryButtonActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  categoryText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: 'white',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  insightsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  insightCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  insightText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
});