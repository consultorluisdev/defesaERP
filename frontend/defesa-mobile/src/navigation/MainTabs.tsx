import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { InspectionsScreen } from '../screens/InspectionsScreen';
import { NewInspectionScreen } from '../screens/NewInspectionScreen';
import { MapScreen } from '../screens/MapScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { BottomNavigation } from '../components/ui/BottomNavigation';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const current = state.routes[state.index].name;
        const map: Record<string, 'home' | 'inspections' | 'new' | 'map' | 'profile'> = {
          Home: 'home', Inspections: 'inspections', NewInspection: 'new', Map: 'map', Profile: 'profile',
        };
        return (
          <BottomNavigation
            active={map[current]}
            onChange={(k) => {
              const route = k === 'home' ? 'Home'
                : k === 'inspections' ? 'Inspections'
                : k === 'new' ? 'NewInspection'
                : k === 'map' ? 'Map'
                : 'Profile';
              navigation.navigate(route);
            }}
          />
        );
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Inspections" component={InspectionsScreen} />
      <Tab.Screen name="NewInspection" component={NewInspectionScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
