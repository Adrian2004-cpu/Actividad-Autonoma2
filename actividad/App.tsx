import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Pantalla1 from './src/screens/Pantalla1';
import Pantalla2 from './src/screens/Pantalla2';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Pantalla1">
        <Stack.Screen
          name="Pantalla1"
          component={Pantalla1}
          options={{ title: 'Divisiones- Adrian Faz' }}
        />
        <Stack.Screen
          name="Pantalla2"
          component={Pantalla2}
          options={{ title: 'Formulario de División' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}