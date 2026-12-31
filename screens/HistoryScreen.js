import React, { Component } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { fetchHistory } from '../context/HistoryActions';

class HistoryScreen extends Component {
    static contextType = AppContext;

    componentDidMount() {
        this.loadHistory();
    }

    loadHistory = () => {
        fetchHistory(this.context.dispatch);
    };

    renderItem = ({ item }) => (
        <View style={styles.item}>
            <Text style={styles.title}>
                {item.make} {item.model} ({item.year || 'unknown year'})
            </Text>
            <Text style={styles.vin}>{item.vin}</Text>
        </View>
    );

    render() {
        const { loading, error, data } = this.context.state.history;

        if (error) {
            return (
                <View style={styles.center}>
                    <Text style={styles.error}>{error}</Text>
                    <Button title="Retry" onPress={this.loadHistory} />
                </View>
            );
        }

        return (
            <FlatList
                data={data}
                keyExtractor={(item) => item._id}
                renderItem={this.renderItem}
                refreshing={loading}
                onRefresh={this.loadHistory}
                ListEmptyComponent={loading ? null : <Text style={styles.empty}>No scrapped vehicles yet.</Text>}
                contentContainerStyle={styles.list}
            />
        );
    }
}

export default HistoryScreen;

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