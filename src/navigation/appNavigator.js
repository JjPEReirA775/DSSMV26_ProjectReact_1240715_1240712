import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import RegisterIntakeScreen from '../screens/RegisterIntakeScreen';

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
                <Stack.Screen name="Intake" component={RegisterIntakeScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}