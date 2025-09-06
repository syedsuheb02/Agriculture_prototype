import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TestTube, Droplets, Thermometer, Leaf } from 'lucide-react-native';
import { LanguageService } from '@/services/LanguageService';

interface SoilData {
  pH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
  temperature: number;
}

interface SoilDataCardProps {
  soilData: SoilData;
  language: string;
}

export function SoilDataCard({ soilData, language }: SoilDataCardProps) {
  const getpHStatus = (pH: number) => {
    if (pH >= 6.5 && pH <= 7.5) return { text: 'Optimal', color: '#22C55E' };
    if (pH >= 6.0 && pH < 6.5) return { text: 'Slightly Acidic', color: '#F59E0B' };
    if (pH > 7.5 && pH <= 8.0) return { text: 'Slightly Alkaline', color: '#F59E0B' };
    return { text: 'Poor', color: '#EF4444' };
  };

  const getNutrientStatus = (value: number, optimal: [number, number]) => {
    if (value >= optimal[0] && value <= optimal[1]) return '#22C55E';
    return '#F59E0B';
  };

  const pHStatus = getpHStatus(soilData.pH);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {LanguageService.getText('soilAnalysis', language)}
        </Text>
        <TestTube size={20} color="#8B5CF6" />
      </View>

      <View style={styles.dataGrid}>
        <View style={styles.dataItem}>
          <View style={styles.dataHeader}>
            <Text style={styles.dataLabel}>pH {LanguageService.getText('level', language)}</Text>
            <View style={[styles.statusDot, { backgroundColor: pHStatus.color }]} />
          </View>
          <Text style={styles.dataValue}>{soilData.pH}</Text>
          <Text style={[styles.statusText, { color: pHStatus.color }]}>{pHStatus.text}</Text>
        </View>

        <View style={styles.dataItem}>
          <View style={styles.dataHeader}>
            <Text style={styles.dataLabel}>{LanguageService.getText('nitrogen', language)}</Text>
            <View style={[styles.statusDot, { backgroundColor: getNutrientStatus(soilData.nitrogen, [40, 60]) }]} />
          </View>
          <Text style={styles.dataValue}>{soilData.nitrogen}%</Text>
        </View>

        <View style={styles.dataItem}>
          <View style={styles.dataHeader}>
            <Text style={styles.dataLabel}>{LanguageService.getText('phosphorus', language)}</Text>
            <View style={[styles.statusDot, { backgroundColor: getNutrientStatus(soilData.phosphorus, [35, 50]) }]} />
          </View>
          <Text style={styles.dataValue}>{soilData.phosphorus}%</Text>
        </View>

        <View style={styles.dataItem}>
          <View style={styles.dataHeader}>
            <Text style={styles.dataLabel}>{LanguageService.getText('potassium', language)}</Text>
            <View style={[styles.statusDot, { backgroundColor: getNutrientStatus(soilData.potassium, [38, 55]) }]} />
          </View>
          <Text style={styles.dataValue}>{soilData.potassium}%</Text>
        </View>

        <View style={styles.dataItem}>
          <View style={styles.dataHeader}>
            <Droplets size={14} color="#3B82F6" />
            <Text style={styles.dataLabel}>{LanguageService.getText('moisture', language)}</Text>
          </View>
          <Text style={styles.dataValue}>{soilData.moisture}%</Text>
        </View>

        <View style={styles.dataItem}>
          <View style={styles.dataHeader}>
            <Thermometer size={14} color="#F59E0B" />
            <Text style={styles.dataLabel}>{LanguageService.getText('soilTemp', language)}</Text>
          </View>
          <Text style={styles.dataValue}>{soilData.temperature}°C</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Leaf size={16} color="#22C55E" />
        <Text style={styles.footerText}>
          {LanguageService.getText('lastAnalyzed', language)}: {LanguageService.getText('yesterday', language)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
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
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  dataGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  dataItem: {
    width: '48%',
    marginBottom: 15,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  dataHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  dataLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 2,
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dataValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  footerText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 5,
  },
});