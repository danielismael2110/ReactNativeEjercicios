import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Ejercicio1 from './src/Ejercicio1';
import Ejercicio2 from './src/Ejercicio2';
import Ejercicio3 from './src/Ejercicio3';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'BoxFit') {
              iconName = focused ? 'image' : 'image-outline';
            } else if (route.name === 'Toggle') {
              iconName = focused ? 'image' : 'image-outline';
            } else if (route.name === 'Loading') {
              iconName = focused ? 'image' : 'image-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#9C27B0',
          tabBarInactiveTintColor: 'gray',
          headerStyle: {
            backgroundColor: '#9C27B0',
          },
          headerTintColor: 'white',
        })}
      >
        <Tab.Screen name="BoxFit" component={Ejercicio1} options={{ title: 'Ejercicio #1 BoxFit' }} />
        <Tab.Screen name="Toggle" component={Ejercicio2} options={{ title: 'Ejercicio #2 Toggle' }} />
        <Tab.Screen name="Loading" component={Ejercicio3} options={{ title: 'Ejercicio #3 Loading' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}