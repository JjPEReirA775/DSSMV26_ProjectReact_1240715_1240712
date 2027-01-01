import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AppButton from '../components/AppButton';
import theme from '../config/theme';

class HomeScreen extends Component {
    go = (screen) => () => this.props.navigation.navigate(screen);

    render() {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Scrapyard</Text>
                <View style={styles.menu}>
                    <AppButton title="Register Vehicle" onPress={this.go('RegisterIntake')} />
                    <AppButton title="View Registry" onPress={this.go('Registry')} />
                    <AppButton title="View Inventory" onPress={this.go('Inventory')} />
                    <AppButton title="View History" onPress={this.go('History')} />
                </View>
            </View>
        );
    }
}

export default HomeScreen;

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: theme.spacing },
    title: { fontSize: 34, fontWeight: 'bold', color: theme.colors.text, textAlign: 'center', marginBottom: 32 },
    menu: { gap: 12 },
});
