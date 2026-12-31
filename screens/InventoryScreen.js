import React, { Component } from 'react';
import { View, Text, FlatList, Button, Pressable, Alert, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { fetchInventory, sellParts } from '../context/InventoryActions';

class InventoryScreen extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = { selected: [] };   // _id das peças escolhidas
    }

    componentDidMount() {
        this.loadInventory();
    }

    loadInventory = () => {
        fetchInventory(this.context.dispatch);
    };

    togglePart = (id) => {
        this.setState(({ selected }) => ({
            selected: selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id],
        }));
    };

    onSellPress = (ids) => {
        Alert.alert('Sell parts?', `${ids.length} part(s) will be removed from the Inventory.`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Sell',
                onPress: () => {
                    this.setState({ selected: [] });
                    sellParts(ids, this.context.dispatch);
                },
            },
        ]);
    };

    renderItem = ({ item }) => (
        <Pressable
            style={[styles.item, this.state.selected.includes(item._id) && styles.itemSelected]}
            onPress={() => this.togglePart(item._id)}
            disabled={this.context.state.inventory.loading}
        >
            <Text style={styles.title}>
                {this.state.selected.includes(item._id) ? '☑' : '☐'} {item.name}
            </Text>
            <Text style={styles.detail}>
                From: {item.associatedMake} {item.associatedModel} ({item.associatedYear || 'unknown year'})
            </Text>
            <Text style={styles.vin}>{item.associatedVIN}</Text>
        </Pressable>
    );

    render() {
        const { loading, error, data } = this.context.state.inventory;

        if (error) {
            return (
                <View style={styles.center}>
                    <Text style={styles.error}>{error}</Text>
                    <Button title="Retry" onPress={this.loadInventory} />
                </View>
            );
        }

        // só conta as escolhidas que ainda estão na lista
        const ids = data.filter((p) => this.state.selected.includes(p._id)).map((p) => p._id);

        return (
            <View style={styles.screen}>
                <FlatList
                    data={data}
                    extraData={this.state.selected}
                    keyExtractor={(item) => item._id}
                    renderItem={this.renderItem}
                    refreshing={loading}
                    onRefresh={this.loadInventory}
                    ListEmptyComponent={loading ? null : <Text style={styles.empty}>No parts available.</Text>}
                    contentContainerStyle={styles.list}
                />
                <View style={styles.footer}>
                    <Button
                        title={`Sell selected (${ids.length})`}
                        onPress={() => this.onSellPress(ids)}
                        disabled={loading || ids.length === 0}
                    />
                </View>
            </View>
        );
    }
}

export default InventoryScreen;

const styles = StyleSheet.create({
    screen: { flex: 1 },
    list: { padding: 16 },
    footer: { padding: 16 },
    itemSelected: { borderColor: '#2563eb', backgroundColor: '#dbeafe' },
    item: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginBottom: 8 },
    title: { fontSize: 16, fontWeight: 'bold' },
    detail: { fontSize: 14, marginTop: 4 },
    vin: { fontSize: 13, color: '#555', marginTop: 4 },
    center: { flex: 1, padding: 16, justifyContent: 'center' },
    error: { color: '#dc2626', marginBottom: 12 },
    empty: { textAlign: 'center', marginTop: 24 },
});