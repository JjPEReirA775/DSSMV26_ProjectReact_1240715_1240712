import React, { Component } from 'react';
import { View, Button } from 'react-native';

class HomeScreen extends Component {
    onRegisterPress = () => {
        this.props.navigation.navigate('RegisterIntake');
    };
    onRegistryPress = () => {
        this.props.navigation.navigate('Registry');
    };

    render() {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Button title="Register Vehicle" onPress={this.onRegisterPress} />
                <Button title="View Registry" onPress={this.onRegistryPress} />
            </View>
        );
    }
}

export default HomeScreen;