import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TrendingUp, TrendingDown, Leaf, DollarSign, Award } from 'lucide-react-native';
import { LanguageService } from '@/services/LanguageService';

interface CropData {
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

interface CropRecommendationCardProps {
  crop: CropData;
  rank: number;
  language: string;
}

export function CropRecommendationCard({ crop, rank, language }: CropRecommendationCardProps) {
  const getSuitabilityColor = (score: number) => {
    if (score >= 85) return '#22C55E';
    if (score >= 70) return '#F59E0B';
    return '#EF4444';
  };

  const getDemandIcon = (trend: string) => {
    switch (trend) {
      case 'rising':
        return <TrendingUp size={16} color="#22C55E" />;
      case 'falling':
        return <TrendingDown size={16} color="#EF4444" />;
      default:
        return <TrendingUp size={16} color="#6B7280" />;
    }
  };

  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.header}>
        <View style={styles.rankBadge}>
          <Text style={styles.rankText}>#{rank}</Text>
        </View>
        <View style={styles.cropInfo}>
          <Text style={styles.cropName}>{crop.name}</Text>
          <Text style={styles.localName}>{crop.localName}</Text>
        </View>
        <View style={[styles.suitabilityBadge, { backgroundColor: getSuitabilityColor(crop.suitability) }]}>
          <Text style={styles.suitabilityText}>{crop.suitability}%</Text>
        </View>
      </View>

      <View style={styles.metricsContainer}>
        <View style={styles.metric}>
          <DollarSign size={16} color="#3B82F6" />
          <Text style={styles.metricLabel}>
            {LanguageService.getText('profitability', language)}
          </Text>
          <Text style={styles.metricValue}>{crop.profitability}%</Text>
        </View>
        
        <View style={styles.metric}>
          <Leaf size={16} color="#22C55E" />
          <Text style={styles.metricLabel}>
            {LanguageService.getText('sustainability', language)}
          </Text>
          <Text style={styles.metricValue}>{crop.sustainability}%</Text>
        </View>

        <View style={styles.metric}>
          <Award size={16} color="#F59E0B" />
          <Text style={styles.metricLabel}>
            {LanguageService.getText('yield', language)}
          </Text>
          <Text style={styles.metricValue}>{crop.expectedYield}</Text>
        </View>
      </View>

      <View style={styles.marketInfo}>
        <View style={styles.priceInfo}>
          <Text style={styles.priceLabel}>
            {LanguageService.getText('currentPrice', language)}
          </Text>
          <Text style={styles.priceValue}>{crop.marketPrice}</Text>
        </View>
        <View style={styles.demandInfo}>
          {getDemandIcon(crop.demandTrend)}
          <Text style={styles.demandText}>
            {LanguageService.getText(crop.demandTrend, language)}
          </Text>
        </View>
      </View>

      <View style={styles.reasonsContainer}>
        <Text style={styles.reasonsTitle}>
          {LanguageService.getText('whyRecommended', language)}:
        </Text>
        {crop.reasons.slice(0, 2).map((reason, index) => (
          <Text key={index} style={styles.reasonText}>
            • {reason}
          </Text>
        ))}
      </View>

      <View style={styles.seasonInfo}>
        <Text style={styles.seasonLabel}>
          {LanguageService.getText('season', language)}: 
        </Text>
        <Text style={styles.seasonValue}>{crop.season}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  rankBadge: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  cropInfo: {
    flex: 1,
  },
  cropName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  localName: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  suitabilityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  suitabilityText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  metric: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#F9FAFB',
    marginHorizontal: 3,
    borderRadius: 8,
  },
  metricLabel: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 3,
    textAlign: 'center',
  },
  metricValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 2,
  },
  marketInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#F0F9FF',
    borderRadius: 8,
    marginBottom: 15,
  },
  priceInfo: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  priceValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 2,
  },
  demandInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  demandText: {
    fontSize: 12,
    marginLeft: 5,
    color: '#4B5563',
    fontWeight: '500',
  },
  reasonsContainer: {
    marginBottom: 15,
  },
  reasonsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  reasonText: {
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 4,
    lineHeight: 18,
  },
  seasonInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  seasonLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  seasonValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#22C55E',
    marginLeft: 5,
  },
});