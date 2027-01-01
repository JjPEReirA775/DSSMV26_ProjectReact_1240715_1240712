import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import RegisterIntakeScreen from '../screens/RegisterIntakeScreen';
import RegistryScreen from '../screens/RegistryScreen';
import InventoryScreen from '../screens/InventoryScreen';
import HistoryScreen from '../screens/HistoryScreen';
import VehicleScreen from '../screens/VehicleScreen';

const Stack = createNativeStackNavigator();
const background = require('../assets/junkyardBG.png');

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Home"
                screenLayout={({ children }) => (
                    <View style={styles.container}>
                        <Image source={background} style={[StyleSheet.absoluteFill, styles.image]} />
                        {children}
                    </View>
                )}
                screenOptions={{
                    headerStyle: { backgroundColor: '#3f342d' },   // castanho escuro, como a garra do ícone
                    headerTintColor: '#fff',
                    headerTitleStyle: { fontWeight: 'bold' },
                }}
            >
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

const styles = StyleSheet.create({
    container: { flex: 1 },
    image: { width: '100%', height: '100%', resizeMode: 'cover' },
});