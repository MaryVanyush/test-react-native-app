import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Alert,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { observer } from 'mobx-react-lite';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useStore } from '../stores';
import { ShiftCard } from '../components/ShiftCard';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Shift } from '../types/shift';

type Props = NativeStackScreenProps<RootStackParamList, 'ShiftsList'>;

export const ShiftsListScreen: React.FC<Props> = observer(({ navigation }) => {
  const { shiftStore } = useStore();

  useEffect(() => {
    if (!shiftStore.isInitialized) {
      initializeApp();
    }
  }, []);

  const initializeApp = async () => {
    try {
      await shiftStore.initializeLocation();
    } catch (error) {
      Alert.alert(
        'Ошибка',
        'Не удалось получить геолокацию. Проверьте разрешения приложения.',
        [
          {
            text: 'Повторить',
            onPress: initializeApp,
          },
          {
            text: 'Отмена',
            style: 'cancel',
          },
        ]
      );
    }
  };

  const handleShiftPress = (shift: Shift) => {
    shiftStore.setSelectedShift(shift);
    navigation.navigate('ShiftDetails', { shift });
  };

  const handleRefresh = () => {
    shiftStore.fetchShifts();
  };

  const renderShiftItem = ({ item }: { item: Shift }) => (
    <ShiftCard shift={item} onPress={() => handleShiftPress(item)} />
  );

  if (shiftStore.loading && !shiftStore.hasShifts) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Загрузка смен...</Text>
      </View>
    );
  }

  if (shiftStore.error && !shiftStore.hasShifts) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Ошибка: {shiftStore.error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={shiftStore.shifts}
        renderItem={renderShiftItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={shiftStore.loading}
            onRefresh={handleRefresh}
            colors={['#007AFF']}
            tintColor="#007AFF"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Нет доступных смен</Text>
          </View>
        }
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  listContainer: {
    padding: 16,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666666',
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: '#666666',
    textAlign: 'center',
  },
});
