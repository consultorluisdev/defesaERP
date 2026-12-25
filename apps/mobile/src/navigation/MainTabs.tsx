import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { ItemsScreen } from '../screens/ItemsScreen';
import { NewItemScreen } from '../screens/NewItemScreen';
import { MapScreen } from '../screens/MapScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { BottomNavigation } from '../components/ui/BottomNavigation';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_KEYS = {
  Home: 'home',
  Items: 'items',
  NewItem: 'new',
  Map: 'map',
  Profile: 'profile',
} as const;

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const current = state.routes[state.index].name as keyof typeof TAB_KEYS;
        const map = TAB_KEYS;
        return (
          <BottomNavigation
            active={map[current]}
            onChange={(k) => {
              const route = (Object.keys(TAB_KEYS) as (keyof typeof TAB_KEYS)[]).find(
                (r) => TAB_KEYS[r] === k,
              );
              if (route) navigation.navigate(route);
            }}
          />
        );
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Items" component={ItemsScreen} />
      <Tab.Screen name="NewItem" component={NewItemScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
