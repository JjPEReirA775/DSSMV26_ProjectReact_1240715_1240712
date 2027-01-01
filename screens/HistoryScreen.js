import React, { Component } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { fetchHistory } from '../context/HistoryActions';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import ErrorBox from '../components/ErrorBox';
import theme from '../config/theme';

class HistoryScreen extends Component {
    static contextType = AppContext;

    componentDidMount() {
        this.loadHistory();
    }

    loadHistory = () => {
        fetchHistory(this.context.dispatch);
    };

    renderItem = ({ item }) => (
        <Card>
            <Text style={styles.title}>
                {item.make} {item.model} ({item.year || 'unknown year'})
            </Text>
            <Text style={styles.vin}>{item.vin}</Text>
        </Card>
    );

    render() {
        const { loading, error, data } = this.context.state.history;

        if (error) {
            return (
                <View style={styles.center}>
                    <ErrorBox message={error} />
                    <AppButton title="Retry" onPress={this.loadHistory} />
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
    list: { padding: theme.padding },
    title: { fontSize: 17, fontWeight: 'bold', color: theme.colors.text },
    vin: { fontSize: 13, color: theme.colors.muted, marginTop: 4 },
    center: { flex: 1, padding: theme.padding, justifyContent: 'center' },
    empty: { textAlign: 'center', marginTop: 24, color: theme.colors.text },
});
