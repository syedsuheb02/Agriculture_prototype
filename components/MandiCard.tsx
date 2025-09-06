import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { MapPin, Phone, Clock, Tag } from 'lucide-react-native';

interface MandiData {
  id: number;
  name: string;
  distance: string;
  contactNumber: string;
  operatingHours: string;
  specialties: string[];
}

interface MandiCardProps {
  mandi: MandiData;
  language: string;
}

export function MandiCard({ mandi, language }: MandiCardProps) {
  const handleCall = () => {
    Linking.openURL(`tel:${mandi.contactNumber}`);
  };

  const handleDirections = () => {
    // Open maps with directions
    Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(mandi.name)}`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.mandiName}>{mandi.name}</Text>
        <View style={styles.distanceContainer}>
          <MapPin size={16} color="#6B7280" />
          <Text style={styles.distance}>{mandi.distance}</Text>
        </View>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Clock size={16} color="#6B7280" />
          <Text style={styles.infoText}>{mandi.operatingHours}</Text>
        </View>
        
        <TouchableOpacity style={styles.infoRow} onPress={handleCall}>
          <Phone size={16} color="#22C55E" />
          <Text style={[styles.infoText, { color: '#22C55E' }]}>
            {mandi.contactNumber}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.specialtiesSection}>
        <View style={styles.specialtiesHeader}>
          <Tag size={16} color="#6B7280" />
          <Text style={styles.specialtiesLabel}>Specialties:</Text>
        </View>
        <View style={styles.specialtiesList}>
          {mandi.specialties.map((specialty, index) => (
            <View key={index} style={styles.specialtyTag}>
              <Text style={styles.specialtyText}>{specialty}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.callButton} onPress={handleCall}>
          <Phone size={16} color="white" />
          <Text style={styles.callButtonText}>Call</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.directionsButton} onPress={handleDirections}>
          <MapPin size={16} color="#22C55E" />
          <Text style={styles.directionsButtonText}>Directions</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mandiName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distance: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  infoSection: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#4B5563',
    marginLeft: 8,
  },
  specialtiesSection: {
    marginBottom: 15,
  },
  specialtiesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  specialtiesLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 6,
  },
  specialtiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  specialtyTag: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  specialtyText: {
    fontSize: 12,
    color: '#22C55E',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22C55E',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginRight: 8,
  },
  callButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#22C55E',
    flex: 1,
    marginLeft: 8,
  },
  directionsButtonText: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});