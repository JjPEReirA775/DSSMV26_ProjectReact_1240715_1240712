import React, { Component } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { movePartsToInventory, discardVehicle, disposalReset } from '../context/VehicleActions';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import ErrorBox from '../components/ErrorBox';
import theme from '../config/theme';

class VehicleScreen extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = { selected: [] };   // posições das peças escolhidas
    }

    componentDidMount() {
        this.mounted = true;
        if (!this.context.state.disposal.loading) this.context.dispatch(disposalReset());
    }

    componentWillUnmount() {
        this.mounted = false;
    }

    togglePart = (index) => {
        this.setState(({ selected }) => ({
            selected: selected.includes(index)
                ? selected.filter((i) => i !== index)
                : [...selected, index],
        }));
    };

    onMovePress = async (vehicle) => {
        const moved = await movePartsToInventory(vehicle, this.state.selected, this.context.dispatch);
        if (moved && this.mounted) this.setState({ selected: [] });
    };

    onDiscardPress = (vehicle) => {
        Alert.alert(
            'Discard vehicle?',
            'It leaves the Registry, goes to History and all its parts go to Inventory.',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Discard', style: 'destructive', onPress: () => this.discard(vehicle) },
            ]
        );
    };

    discard = async (vehicle) => {
        const done = await discardVehicle(vehicle, this.context.dispatch);
        if (done && this.mounted) this.props.navigation.goBack();
    };

    render() {
        const { registry, disposal } = this.context.state;
        const vehicle = registry.data.find((v) => v._id === this.props.route.params.id);
        const { selected } = this.state;

        if (!vehicle) return <Text style={styles.empty}>Vehicle not in the Registry.</Text>;

        return (
            <ScrollView contentContainerStyle={styles.container}>
                <Card>
                    <Text style={styles.title}>
                        {vehicle.make} {vehicle.model} ({vehicle.year || 'unknown year'})
                    </Text>
                    <Text style={styles.vin}>{vehicle.vin}</Text>
                </Card>

                <ErrorBox message={disposal.error} />
                {disposal.loading && <Text style={styles.status}>Saving...</Text>}

                <Text style={styles.section}>Parts</Text>
                {vehicle.parts.length === 0 && <Text style={styles.empty}>No parts on this vehicle.</Text>}
                {vehicle.parts.map((part, index) => (
                    <Card
                        key={index}
                        selected={selected.includes(index)}
                        onPress={() => this.togglePart(index)}
                        disabled={disposal.loading}
                    >
                        <Text style={styles.partText}>
                            {selected.includes(index) ? '☑' : '☐'} {part.name ?? JSON.stringify(part)}
                        </Text>
                    </Card>
                ))}

                <View style={styles.actions}>
                    <AppButton
                        title="Move selected to Inventory"
                        onPress={() => this.onMovePress(vehicle)}
                        disabled={disposal.loading || selected.length === 0}
                    />
                    <AppButton
                        title="Discard vehicle"
                        danger
                        onPress={() => this.onDiscardPress(vehicle)}
                        disabled={disposal.loading}
                    />
                </View>
            </ScrollView>
        );
    }
}

export default VehicleScreen;

const styles = StyleSheet.create({
    container: { padding: theme.padding },
    title: { fontSize: 18, fontWeight: 'bold', color: theme.colors.text },
    vin: { fontSize: 13, color: theme.colors.muted, marginTop: 4 },
    section: { fontSize: 16, fontWeight: '600', color: theme.colors.text, marginTop: 8, marginBottom: 8 },
    partText: { fontSize: 16, color: theme.colors.text },
    status: { color: theme.colors.text, marginBottom: 12 },
    actions: { marginTop: 16, gap: 12 },
    empty: { textAlign: 'center', marginTop: 24, color: theme.colors.text },
});
