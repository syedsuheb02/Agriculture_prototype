import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TrendingUp, TrendingDown, MapPin, Clock } from 'lucide-react-native';

interface MarketData {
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

interface MarketPriceCardProps {
  data: MarketData;
  language: string;
}

export function MarketPriceCard({ data, language }: MarketPriceCardProps) {
  const isPositive = data.change > 0;
  const changeColor = isPositive ? '#22C55E' : '#EF4444';
  
  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'high': return '#22C55E';
      case 'medium': return '#F59E0B';
      case 'low': return '#EF4444';
      default: return '#6B7280';
    }
  };

  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.header}>
        <View style={styles.cropInfo}>
          <Text style={styles.cropName}>{data.crop}</Text>
          <Text style={styles.localName}>{data.localName}</Text>
        </View>
        
        <View style={styles.priceInfo}>
          <Text style={styles.currentPrice}>₹{data.currentPrice}</Text>
          <Text style={styles.unit}>per {data.unit}</Text>
        </View>
      </View>

      <View style={styles.changeContainer}>
        <View style={styles.changeInfo}>
          {isPositive ? (
            <TrendingUp size={16} color={changeColor} />
          ) : (
            <TrendingDown size={16} color={changeColor} />
          )}
          <Text style={[styles.changeText, { color: changeColor }]}>
            {isPositive ? '+' : ''}{data.change}%
          </Text>
        </View>
        
        <View style={[styles.demandBadge, { backgroundColor: getDemandColor(data.demand) }]}>
          <Text style={styles.demandText}>{data.demand} demand</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.marketInfo}>
          <MapPin size={14} color="#6B7280" />
          <Text style={styles.marketText}>{data.market}</Text>
        </View>
        
        <View style={styles.timeInfo}>
          <Clock size={14} color="#6B7280" />
          <Text style={styles.timeText}>{data.lastUpdated}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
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
  cropInfo: {
    flex: 1,
  },
  cropName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  localName: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  unit: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  changeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  changeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  demandBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  demandText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  marketInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  marketText: {
    fontSize: 12,
    color: '#4B5563',
    marginLeft: 4,
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
});