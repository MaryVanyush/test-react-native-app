import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ShiftsListScreen } from '../screens/ShiftsListScreen';
import { ShiftDetailsScreen } from '../screens/ShiftDetailsScreen';
import { Shift } from '../types/shift';

export type RootStackParamList = {
  ShiftsList: undefined;
  ShiftDetails: { shift: Shift };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ShiftsList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Stack.Screen
          name="ShiftsList"
          component={ShiftsListScreen}
          options={{
            title: 'Доступные смены',
          }}
        />
        <Stack.Screen
          name="ShiftDetails"
          component={ShiftDetailsScreen}
          options={{
            title: 'Детали смены',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
