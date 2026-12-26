import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  InspectionDetails: { id: string };
  Occurrences: undefined;
  Alerts: undefined;
  Reports: undefined;
  Checklist: undefined;
  Team: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Inspections: undefined;
  NewInspection: undefined;
  Map: undefined;
  Profile: undefined;
};

export type AppTabNavigationProp<T extends keyof MainTabParamList> = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, T>,
  NativeStackNavigationProp<RootStackParamList>
>;

export type AppStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;
