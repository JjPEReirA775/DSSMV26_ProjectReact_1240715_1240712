import React, { Component } from 'react';
import { View, Text, Button, ScrollView, Pressable, Alert, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { movePartsToInventory, discardVehicle, disposalReset } from '../context/VehicleActions';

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
                <Text style={styles.title}>
                    {vehicle.make} {vehicle.model} ({vehicle.year || 'unknown year'})
                </Text>
                <Text style={styles.vin}>{vehicle.vin}</Text>

                {disposal.error && <Text style={styles.error}>{disposal.error}</Text>}
                {disposal.loading && <Text>Saving...</Text>}

                {vehicle.parts.length === 0 && <Text style={styles.empty}>No parts on this vehicle.</Text>}
                {vehicle.parts.map((part, index) => (
                    <Pressable
                        key={index}
                        style={[styles.part, selected.includes(index) && styles.partSelected]}
                        onPress={() => this.togglePart(index)}
                        disabled={disposal.loading}
                    >
                        <Text>
                            {selected.includes(index) ? '☑' : '☐'} {part.name ?? JSON.stringify(part)}
                        </Text>
                    </Pressable>
                ))}

                <View style={styles.actions}>
                    <Button
                        title="Move selected to Inventory"
                        onPress={() => this.onMovePress(vehicle)}
                        disabled={disposal.loading || selected.length === 0}
                    />
                    <Button
                        title="Discard vehicle"
                        color="#dc2626"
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
    container: { padding: 16 },
    title: { fontSize: 18, fontWeight: 'bold' },
    vin: { fontSize: 13, color: '#555', marginTop: 4, marginBottom: 12 },
    part: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginTop: 8 },
    partSelected: { borderColor: '#2563eb', backgroundColor: '#dbeafe' },
    actions: { marginTop: 24, gap: 12 },
    error: { color: '#dc2626', marginBottom: 12 },
    empty: { textAlign: 'center', marginTop: 24 },
});