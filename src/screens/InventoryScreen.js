import React, { Component } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import AppContext from '../store/AppContext';
import { fetchInventory } from '../actions/inventoryActions';

class InventoryScreen extends Component {
    static contextType = AppContext;

    componentDidMount() {
        this.loadInventory();
    }

    loadInventory = () => {
        fetchInventory(this.context.dispatch);
    };

    renderItem = ({ item }) => (
        <View style={styles.item}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.detail}>
                From: {item.associatedMake} {item.associatedModel} ({item.associatedYear || 'unknown year'})
            </Text>
            <Text style={styles.vin}>{item.associatedVIN}</Text>
        </View>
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

        return (
            <FlatList
                data={data}
                keyExtractor={(item) => item._id}
                renderItem={this.renderItem}
                refreshing={loading}
                onRefresh={this.loadInventory}
                ListEmptyComponent={loading ? null : <Text style={styles.empty}>No parts available.</Text>}
                contentContainerStyle={styles.list}
            />
        );
    }
}

export default InventoryScreen;

const styles = StyleSheet.create({
    list: { padding: 16 },
    item: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginBottom: 8 },
    title: { fontSize: 16, fontWeight: 'bold' },
    detail: { fontSize: 14, marginTop: 4 },
    vin: { fontSize: 13, color: '#555', marginTop: 4 },
    center: { flex: 1, padding: 16, justifyContent: 'center' },
    error: { color: '#dc2626', marginBottom: 12 },
    empty: { textAlign: 'center', marginTop: 24 },
});