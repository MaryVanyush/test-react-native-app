import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Shift } from '../types/shift';

interface ShiftCardProps {
  shift: Shift;
  onPress: () => void;
}

const { width } = Dimensions.get('window');

export const ShiftCard: React.FC<ShiftCardProps> = ({ shift, onPress }) => {
  const formatWorkTypes = () => {
    return shift.workTypes.map(type => type.nameOne).join(', ');
  };

  const formatRating = () => {
    if (shift.customerRating === null) {
      return 'Нет рейтинга';
    }
    return `${shift.customerRating.toFixed(1)} ⭐`;
  };

  const getAvailableSpots = () => {
    return Math.max(0, shift.planWorkers - shift.currentWorkers);
  };

  const isFullyBooked = () => {
    return shift.currentWorkers >= shift.planWorkers;
  };

  return (
    <TouchableOpacity
      style={[styles.card, isFullyBooked() && styles.fullyBookedCard]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header with logo and company name */}
      <View style={styles.header}>
        <Image
          source={{ uri: shift.logo }}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.headerInfo}>
          <Text style={styles.companyName} numberOfLines={2}>
            {shift.companyName}
          </Text>
          <Text style={styles.workType} numberOfLines={1}>
            {formatWorkTypes()}
          </Text>
        </View>
        {shift.isPromotionEnabled && (
          <View style={styles.promotionBadge}>
            <Text style={styles.promotionText}>🔥</Text>
          </View>
        )}
      </View>

      {/* Date and time */}
      <View style={styles.timeInfo}>
        <Text style={styles.date}>{shift.dateStartByCity}</Text>
        <Text style={styles.time}>
          {shift.timeStartByCity} - {shift.timeEndByCity}
        </Text>
      </View>

      {/* Workers and payment info */}
      <View style={styles.bottomInfo}>
        <View style={styles.workersInfo}>
          <Text style={styles.workersText}>
            Мест: {getAvailableSpots()} из {shift.planWorkers}
          </Text>
          {isFullyBooked() && (
            <Text style={styles.fullyBookedText}>Мест нет</Text>
          )}
        </View>
        
        <View style={styles.paymentInfo}>
          <Text style={styles.price}>
            {shift.priceWorker.toLocaleString()} ₽
          </Text>
          {shift.bonusPriceWorker > 0 && (
            <Text style={styles.bonus}>
              +{shift.bonusPriceWorker.toLocaleString()} ₽
            </Text>
          )}
        </View>
      </View>

      {/* Rating */}
      <View style={styles.ratingContainer}>
        <Text style={styles.rating}>{formatRating()}</Text>
        <Text style={styles.reviews}>{shift.customerFeedbacksCount}</Text>
      </View>

      {/* Address */}
      <Text style={styles.address} numberOfLines={2}>
        📍 {shift.address}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  fullyBookedCard: {
    opacity: 0.7,
    borderColor: '#FF3B30',
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  logo: {
    width: 60,
    height: 40,
    marginRight: 12,
    borderRadius: 6,
  },
  headerInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
    lineHeight: 20,
  },
  workType: {
    fontSize: 14,
    color: '#666666',
  },
  promotionBadge: {
    backgroundColor: '#FF9500',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 8,
  },
  promotionText: {
    fontSize: 12,
  },
  timeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  time: {
    fontSize: 14,
    color: '#666666',
  },
  bottomInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  workersInfo: {
    flex: 1,
  },
  workersText: {
    fontSize: 14,
    color: '#666666',
  },
  fullyBookedText: {
    fontSize: 12,
    color: '#FF3B30',
    fontWeight: '600',
    marginTop: 2,
  },
  paymentInfo: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#34C759',
  },
  bonus: {
    fontSize: 14,
    color: '#FF9500',
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 14,
    color: '#666666',
  },
  reviews: {
    fontSize: 12,
    color: '#999999',
  },
  address: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 18,
  },
});
