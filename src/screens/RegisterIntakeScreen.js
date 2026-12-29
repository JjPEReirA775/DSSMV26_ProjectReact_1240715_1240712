import React, { Component } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AppContext from '../store/AppContext';
import { lookupVehicle, registerVehicle, intakeReset } from '../actions/intakeActions';

class RegisterIntakeScreen extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = { vin: '' };
    }

    componentDidMount() {
        this.context.dispatch(intakeReset());
    }

    onConfirmPress = () => {
        lookupVehicle(this.state.vin, this.context.dispatch);
    };

    onSavePress = () => {
        const { vehicle } = this.context.state.intake;
        registerVehicle({ ...vehicle, isSalvageable: false, parts: [] }, this.context.dispatch);
    };

    render() {
        const { loading, error, vehicle, saved } = this.context.state.intake;

        return (
            <View style={styles.container}>
                <Text style={styles.label}>Vehicle VIN</Text>

                <TextInput
                    style={styles.input}
                    value={this.state.vin}
                    onChangeText={(vin) => this.setState({ vin })}
                    placeholder="17-character VIN"
                    autoCapitalize="characters"
                    autoCorrect={false}
                    maxLength={17}
                />

                {error && <Text style={styles.error}>{error}</Text>}
                {loading && <Text>Loading...</Text>}
                {vehicle && (
                    <Text style={styles.result}>
                        {vehicle.make} {vehicle.model} ({vehicle.year})
                    </Text>
                )}

                <Button title="Confirm" onPress={this.onConfirmPress} disabled={loading} />
                {saved && <Text style={styles.result}>Vehicle registered successfully.</Text>}
                {vehicle && <Button title="Save vehicle" onPress={this.onSavePress} disabled={loading} />}
            </View>
        );
    }
}

export default RegisterIntakeScreen;

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, justifyContent: 'center' },
    label: { fontSize: 16, marginBottom: 8 },
    input: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginBottom: 12 },
    error: { color: '#dc2626', marginBottom: 12 },
    result: { fontSize: 16, marginBottom: 12 },
});