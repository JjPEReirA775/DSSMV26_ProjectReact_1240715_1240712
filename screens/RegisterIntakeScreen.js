import React, { Component } from 'react';
import { View, Text, TextInput, Button, ScrollView, Pressable, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { lookupVehicle, submitIntake, intakeReset, partToggled, answerSalvageable } from '../context/IntakeActions';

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
        const { intake, parts } = this.context.state;
        submitIntake(intake, parts, this.context.dispatch);
    };

    render() {
        const { loading, error, vehicle, saved, salvageable } = this.context.state.intake;
        const parts = this.context.state.parts;

        return (
            <ScrollView contentContainerStyle={styles.container}>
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

                <Button title="Confirm" onPress={this.onConfirmPress} disabled={loading || parts.loading} />
                {saved && <Text style={styles.result}>Vehicle registered successfully.</Text>}

                {vehicle && (
                    <View style={styles.question}>
                        <Text style={styles.label}>Is this vehicle salvageable?</Text>
                        <View style={styles.answers}>
                            <Button
                                title="Yes"
                                onPress={() => answerSalvageable(true, vehicle, this.context.dispatch)}
                                disabled={parts.loading || salvageable === true}
                            />
                            <Button
                                title="No"
                                onPress={() => answerSalvageable(false, vehicle, this.context.dispatch)}
                                disabled={parts.loading || salvageable === false}
                            />
                        </View>
                    </View>
                )}

                {salvageable === false && <Text>Vehicle is not salvageable.</Text>}

                {salvageable === true && (
                    <View>
                        {parts.loading && <Text>Loading parts...</Text>}
                        {parts.error && <Text style={styles.error}>{parts.error}</Text>}
                        {parts.items && parts.items.length === 0 && <Text>No parts found.</Text>}
                        {parts.items && parts.items.map((part) => (
                            <Pressable
                                key={part._id}
                                style={[styles.part, parts.selected.includes(part._id) && styles.partSelected]}
                                onPress={() => this.context.dispatch(partToggled(part._id))}
                            >
                                <Text>
                                    {parts.selected.includes(part._id) ? '☑' : '☐'} {part.name ?? JSON.stringify(part)}
                                </Text>
                            </Pressable>
                        ))}
                        {parts.items && parts.items.length > 0 && (
                            <Text style={styles.result}>Selected: {parts.selected.length}</Text>
                        )}
                    </View>
                )}
                {vehicle && (
                    <Button
                        title="Save vehicle"
                        onPress={this.onSavePress}
                        disabled={loading || parts.loading || salvageable === null}
                    />
                )}
            </ScrollView>
        );
    }
}

export default RegisterIntakeScreen;

const styles = StyleSheet.create({
    container: { flexGrow: 1, padding: 16, justifyContent: 'center' },
    label: { fontSize: 16, marginBottom: 8 },
    input: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginBottom: 12 },
    error: { color: '#dc2626', marginBottom: 12 },
    result: { fontSize: 16, marginBottom: 12 },
    question: { marginTop: 16, marginBottom: 12 },
    answers: { flexDirection: 'row', justifyContent: 'space-around' },
    part: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginTop: 8 },
    partSelected: { borderColor: '#2563eb', backgroundColor: '#dbeafe' },
});