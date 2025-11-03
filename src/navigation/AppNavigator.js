/**
 * App Navigator
 * Main navigation structure using React Navigation
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import MapScreen from '../screens/MapScreen';
import RepresentativesScreen from '../screens/RepresentativesScreen';
import RepresentativeDetailScreen from '../screens/RepresentativeDetailScreen';
import BillsScreen from '../screens/BillsScreen';
import BillDetailScreen from '../screens/BillDetailScreen';
import NewsScreen from '../screens/NewsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Map Stack Navigator
const MapStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#1e40af',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="MapView" 
      component={MapScreen}
      options={{ title: 'Map' }}
    />
    <Stack.Screen 
      name="RepresentativeDetail" 
      component={RepresentativeDetailScreen}
      options={{ title: 'Representative Details' }}
    />
  </Stack.Navigator>
);

// Representatives Stack Navigator
const RepresentativesStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#1e40af',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="RepresentativesList" 
      component={RepresentativesScreen}
      options={{ title: 'Your Representatives' }}
    />
    <Stack.Screen 
      name="RepresentativeDetail" 
      component={RepresentativeDetailScreen}
      options={{ title: 'Representative Details' }}
    />
  </Stack.Navigator>
);

// Bills Stack Navigator
const BillsStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#1e40af',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="BillsList" 
      component={BillsScreen}
      options={{ title: 'Bills & Policy' }}
    />
    <Stack.Screen 
      name="BillDetail" 
      component={BillDetailScreen}
      options={{ title: 'Bill Details' }}
    />
  </Stack.Navigator>
);

// News Stack Navigator
const NewsStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#1e40af',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="NewsFeed" 
      component={NewsScreen}
      options={{ title: 'News' }}
    />
  </Stack.Navigator>
);

// Profile Stack Navigator
const ProfileStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#1e40af',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="ProfileView" 
      component={ProfileScreen}
      options={{ title: 'Profile' }}
    />
  </Stack.Navigator>
);

// Bottom Tab Navigator
const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'Map') {
          iconName = focused ? 'map' : 'map-outline';
        } else if (route.name === 'Representatives') {
          iconName = focused ? 'people' : 'people-outline';
        } else if (route.name === 'Bills') {
          iconName = focused ? 'document-text' : 'document-text-outline';
        } else if (route.name === 'News') {
          iconName = focused ? 'newspaper' : 'newspaper-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#1e40af',
      tabBarInactiveTintColor: 'gray',
      tabBarStyle: {
        paddingBottom: 5,
        paddingTop: 5,
        height: 60,
      },
    })}
  >
    <Tab.Screen name="Map" component={MapStack} />
    <Tab.Screen name="Representatives" component={RepresentativesStack} />
    <Tab.Screen name="Bills" component={BillsStack} />
    <Tab.Screen name="News" component={NewsStack} />
    <Tab.Screen name="Profile" component={ProfileStack} />
  </Tab.Navigator>
);

// Main App Navigator
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};

export default AppNavigator;
