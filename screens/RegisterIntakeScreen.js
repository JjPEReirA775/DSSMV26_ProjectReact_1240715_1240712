import React, { Component } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { lookupVehicle, submitIntake, intakeReset, partToggled, answerSalvageable } from '../context/IntakeActions';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import ErrorBox from '../components/ErrorBox';
import theme from '../config/theme';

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
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.label}>Vehicle VIN</Text>

                <TextInput
                    style={styles.input}
                    value={this.state.vin}
                    onChangeText={(vin) => this.setState({ vin })}
                    placeholder="17-character VIN"
                    placeholderTextColor={theme.colors.muted}
                    autoCapitalize="characters"
                    autoCorrect={false}
                    maxLength={17}
                />

                <ErrorBox message={error} />
                {loading && <Text style={styles.status}>Loading...</Text>}
                {vehicle && (
                    <Card>
                        <Text style={styles.result}>
                            {vehicle.make} {vehicle.model} ({vehicle.year})
                        </Text>
                    </Card>
                )}

                <AppButton title="Confirm" onPress={this.onConfirmPress} disabled={loading || parts.loading} />
                {saved && (
                    <Card style={styles.success}>
                        <Text style={styles.result}>Vehicle registered successfully.</Text>
                    </Card>
                )}

                {vehicle && (
                    <View style={styles.question}>
                        <Text style={styles.label}>Is this vehicle salvageable?</Text>
                        <View style={styles.answers}>
                            <AppButton
                                title="Yes"
                                style={styles.answer}
                                selected={salvageable === true}
                                onPress={() => answerSalvageable(true, vehicle, this.context.dispatch)}
                                disabled={parts.loading || salvageable === true}
                            />
                            <AppButton
                                title="No"
                                style={styles.answer}
                                selected={salvageable === false}
                                onPress={() => answerSalvageable(false, vehicle, this.context.dispatch)}
                                disabled={parts.loading || salvageable === false}
                            />
                        </View>
                    </View>
                )}

                {salvageable === false && <Text style={styles.status}>Vehicle is not salvageable.</Text>}

                {salvageable === true && (
                    <View>
                        {parts.loading && <Text style={styles.status}>Loading parts...</Text>}
                        <ErrorBox message={parts.error} />
                        {parts.items && parts.items.length === 0 && <Text style={styles.status}>No parts found.</Text>}
                        {parts.items && parts.items.map((part) => (
                            <Card
                                key={part._id}
                                selected={parts.selected.includes(part._id)}
                                onPress={() => this.context.dispatch(partToggled(part._id))}
                            >
                                <Text style={styles.partText}>
                                    {parts.selected.includes(part._id) ? '☑' : '☐'} {part.name ?? JSON.stringify(part)}
                                </Text>
                            </Card>
                        ))}
                        {parts.items && parts.items.length > 0 && (
                            <Text style={styles.status}>Selected: {parts.selected.length}</Text>
                        )}
                    </View>
                )}
                {vehicle && (
                    <AppButton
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
    container: { flexGrow: 1, padding: theme.padding, justifyContent: 'center', gap: 12 },
    label: { fontSize: 16, fontWeight: '600', color: theme.colors.text },
    input: {
        backgroundColor: theme.colors.input,
        borderWidth: 1,
        borderColor: theme.colors.cardBorder,
        borderRadius: theme.radius,
        padding: 14,
        fontSize: 16,
        color: theme.colors.text,
    },
    status: { color: theme.colors.text },
    result: { fontSize: 16, color: theme.colors.text },
    success: { borderColor: theme.colors.primary },
    question: { marginTop: 8, gap: 12 },
    answers: { flexDirection: 'row', gap: 12 },
    answer: { flex: 1 },
    partText: { fontSize: 16, color: theme.colors.text },
});
