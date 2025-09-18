import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'ShiftDetails'>;

const { width } = Dimensions.get('window');

export const ShiftDetailsScreen: React.FC<Props> = ({ route }) => {
  const { shift } = route.params;

  const formatWorkTypes = () => {
    return shift.workTypes.map(type => type.name).join(', ');
  };

  const formatRating = () => {
    if (shift.customerRating === null) {
      return 'Нет рейтинга';
    }
    return `${shift.customerRating.toFixed(1)} ⭐`;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Company Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={{ uri: shift.logo }}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Company Info */}
      <View style={styles.section}>
        <Text style={styles.companyName}>{shift.companyName}</Text>
        <Text style={styles.address}>{shift.address}</Text>
      </View>

      {/* Shift Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Детали смены</Text>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Дата:</Text>
          <Text style={styles.detailValue}>{shift.dateStartByCity}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Время:</Text>
          <Text style={styles.detailValue}>
            {shift.timeStartByCity} - {shift.timeEndByCity}
          </Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Тип работы:</Text>
          <Text style={styles.detailValue}>{formatWorkTypes()}</Text>
        </View>
      </View>

      {/* Workers Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Работники</Text>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Требуется:</Text>
          <Text style={styles.detailValue}>{shift.planWorkers}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Набрано:</Text>
          <Text style={styles.detailValue}>{shift.currentWorkers}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Свободных мест:</Text>
          <Text style={[
            styles.detailValue,
            { color: shift.planWorkers > shift.currentWorkers ? '#34C759' : '#FF3B30' }
          ]}>
            {Math.max(0, shift.planWorkers - shift.currentWorkers)}
          </Text>
        </View>
      </View>

      {/* Payment Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Оплата</Text>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Базовая ставка:</Text>
          <Text style={styles.priceValue}>{shift.priceWorker.toLocaleString()} ₽</Text>
        </View>
        
        {shift.bonusPriceWorker > 0 && (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Бонус:</Text>
            <Text style={styles.bonusValue}>+{shift.bonusPriceWorker.toLocaleString()} ₽</Text>
          </View>
        )}
      </View>

      {/* Rating Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Рейтинг работодателя</Text>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Рейтинг:</Text>
          <Text style={styles.detailValue}>{formatRating()}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Отзывы:</Text>
          <Text style={styles.detailValue}>{shift.customerFeedbacksCount}</Text>
        </View>
      </View>

      {shift.isPromotionEnabled && (
        <View style={styles.promotionBadge}>
          <Text style={styles.promotionText}>🔥 Акционная смена</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  contentContainer: {
    padding: 16,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logo: {
    width: width * 0.6,
    height: 80,
  },
  section: {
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
  companyName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 8,
    textAlign: 'center',
  },
  address: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 16,
    color: '#666666',
    flex: 1,
  },
  detailValue: {
    fontSize: 16,
    color: '#1C1C1E',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  priceValue: {
    fontSize: 18,
    color: '#34C759',
    fontWeight: '700',
    flex: 1,
    textAlign: 'right',
  },
  bonusValue: {
    fontSize: 16,
    color: '#FF9500',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  promotionBadge: {
    backgroundColor: '#FF9500',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  promotionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
