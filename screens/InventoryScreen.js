import React, { Component } from 'react';
import { View, Text, FlatList, Alert, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { fetchInventory, sellParts } from '../context/InventoryActions';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import ErrorBox from '../components/ErrorBox';
import theme from '../config/theme';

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
        <Card
            selected={this.state.selected.includes(item._id)}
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
        </Card>
    );

    render() {
        const { loading, error, data } = this.context.state.inventory;

        if (error) {
            return (
                <View style={styles.center}>
                    <ErrorBox message={error} />
                    <AppButton title="Retry" onPress={this.loadInventory} />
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
                    <AppButton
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
    list: { padding: theme.padding },
    footer: { padding: theme.padding },
    title: { fontSize: 17, fontWeight: 'bold', color: theme.colors.text },
    detail: { fontSize: 14, marginTop: 4, color: theme.colors.text },
    vin: { fontSize: 13, color: theme.colors.muted, marginTop: 4 },
    center: { flex: 1, padding: theme.padding, justifyContent: 'center' },
    empty: { textAlign: 'center', marginTop: 24, color: theme.colors.text },
});
