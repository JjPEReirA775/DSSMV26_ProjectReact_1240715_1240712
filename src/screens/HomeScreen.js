import React, { Component } from 'react';
import { View, Button } from 'react-native';

class HomeScreen extends Component {
    onRegisterPress = () => {
        this.props.navigation.navigate('RegisterIntake');
    };
    onRegistryPress = () => {
        this.props.navigation.navigate('Registry');
    };
    onInventoryPress = () => {
        this.props.navigation.navigate('Inventory');
    };
    onHistoryPress = () => {
        this.props.navigation.navigate('History');
    };

    render() {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Button title="Register Vehicle" onPress={this.onRegisterPress} />
                <Button title="View Registry" onPress={this.onRegistryPress} />
                <Button title="View Inventory" onPress={this.onInventoryPress} />
                <Button title="View History" onPress={this.onHistoryPress} />
            </View>
        );
    }
}

export default HomeScreen;