import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Info, Leaf, Shield } from 'lucide-react-native';
import { LanguageService } from '@/services/LanguageService';

interface DiseaseResult {
  diseaseDetected: boolean;
  diseaseName?: string;
  confidence: number;
  severity?: 'mild' | 'moderate' | 'severe';
  description: string;
  treatments: string[];
  preventions: string[];
  organicSolutions: string[];
}

interface DiseaseResultCardProps {
  result: DiseaseResult;
  language: string;
}

export function DiseaseResultCard({ result, language }: DiseaseResultCardProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild': return '#22C55E';
      case 'moderate': return '#F59E0B';
      case 'severe': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return '#22C55E';
    if (confidence >= 70) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <View style={styles.card}>
      {/* Result Header */}
      <View style={styles.header}>
        {result.diseaseDetected ? (
          <AlertTriangle size={24} color="#F59E0B" />
        ) : (
          <CheckCircle size={24} color="#22C55E" />
        )}
        <View style={styles.headerText}>
          <Text style={styles.resultTitle}>
            {result.diseaseDetected 
              ? LanguageService.getText('diseaseDetected', language)
              : LanguageService.getText('plantHealthy', language)
            }
          </Text>
          <Text style={[styles.confidence, { color: getConfidenceColor(result.confidence) }]}>
            {result.confidence}% {LanguageService.getText('confidence', language)}
          </Text>
        </View>
      </View>

      {/* Disease Information */}
      {result.diseaseDetected && result.diseaseName && (
        <View style={styles.diseaseInfo}>
          <Text style={styles.diseaseName}>{result.diseaseName}</Text>
          {result.severity && (
            <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(result.severity) }]}>
              <Text style={styles.severityText}>
                {LanguageService.getText(result.severity, language)}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.description}>{result.description}</Text>
      </View>

      {/* Treatment Section */}
      {result.diseaseDetected && result.treatments.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Shield size={18} color="#3B82F6" />
            <Text style={styles.sectionTitle}>
              {LanguageService.getText('treatments', language)}
            </Text>
          </View>
          {result.treatments.map((treatment, index) => (
            <Text key={index} style={styles.listItem}>
              • {treatment}
            </Text>
          ))}
        </View>
      )}

      {/* Prevention Section */}
      {result.preventions.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Leaf size={18} color="#22C55E" />
            <Text style={styles.sectionTitle}>
              {LanguageService.getText('prevention', language)}
            </Text>
          </View>
          {result.preventions.slice(0, 3).map((prevention, index) => (
            <Text key={index} style={styles.listItem}>
              • {prevention}
            </Text>
          ))}
        </View>
      )}

      {/* Organic Solutions */}
      {result.organicSolutions.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Leaf size={18} color="#10B981" />
            <Text style={styles.sectionTitle}>
              {LanguageService.getText('organicSolutions', language)}
            </Text>
          </View>
          {result.organicSolutions.slice(0, 2).map((solution, index) => (
            <Text key={index} style={styles.listItem}>
              • {solution}
            </Text>
          ))}
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>
            {LanguageService.getText('getDetailedReport', language)}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton}>
          <Info size={16} color="#3B82F6" />
          <Text style={styles.secondaryButtonText}>
            {LanguageService.getText('contactExpert', language)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    marginLeft: 12,
    flex: 1,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  confidence: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  diseaseInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
  },
  diseaseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
  },
  severityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
  },
  listItem: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 6,
    lineHeight: 20,
  },
  actionButtons: {
    marginTop: 10,
  },
  primaryButton: {
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F9FF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  secondaryButtonText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});