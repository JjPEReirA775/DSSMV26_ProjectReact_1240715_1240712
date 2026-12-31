import React, { Component } from 'react';
import { View, Text, FlatList, Button, Pressable, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { fetchRegistry } from '../context/RegistryActions';

class RegistryScreen extends Component {
    static contextType = AppContext;

    componentDidMount() {
        this.loadRegistry();
    }

    loadRegistry = () => {
        fetchRegistry(this.context.dispatch);
    };

    renderItem = ({ item }) => (
        <Pressable
            style={styles.item}
            onPress={() => this.props.navigation.navigate('Vehicle', { id: item._id })}
        >
            <Text style={styles.model}>{item.model || 'Unknown model'}</Text>
            <Text style={styles.vin}>{item.vin}</Text>
        </Pressable>
    );

    render() {
        const { loading, error, data } = this.context.state.registry;

        if (error) {
            return (
                <View style={styles.center}>
                    <Text style={styles.error}>{error}</Text>
                    <Button title="Retry" onPress={this.loadRegistry} />
                </View>
            );
        }

        return (
            <FlatList
                data={data}
                keyExtractor={(item) => item._id}
                renderItem={this.renderItem}
                refreshing={loading}
                onRefresh={this.loadRegistry}
                ListEmptyComponent={loading ? null : <Text style={styles.empty}>No vehicles registered.</Text>}
                contentContainerStyle={styles.list}
            />
        );
    }
}

export default RegistryScreen;

const styles = StyleSheet.create({
    list: { padding: 16 },
    item: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12, marginBottom: 8 },
    model: { fontSize: 16, fontWeight: 'bold' },
    vin: { fontSize: 13, color: '#555', marginTop: 4 },
    center: { flex: 1, padding: 16, justifyContent: 'center' },
    error: { color: '#dc2626', marginBottom: 12 },
    empty: { textAlign: 'center', marginTop: 24 },
});