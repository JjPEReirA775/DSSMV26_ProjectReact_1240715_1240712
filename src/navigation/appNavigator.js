import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import RegisterIntakeScreen from '../screens/RegisterIntakeScreen';
import RegistryScreen from '../screens/RegistryScreen';
import InventoryScreen from '../screens/InventoryScreen';
import HistoryScreen from '../screens/HistoryScreen';
import VehicleScreen from '../screens/VehicleScreen.js';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen
                    name="RegisterIntake"
                    component={RegisterIntakeScreen}
                    options={{ title: 'Register Intake' }}
                />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Registry" component={RegistryScreen} />
                <Stack.Screen name="Inventory" component={InventoryScreen} />
                <Stack.Screen name="History" component={HistoryScreen} />
                <Stack.Screen name="Vehicle" component={VehicleScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}