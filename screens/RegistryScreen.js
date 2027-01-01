import React, { Component } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { fetchRegistry } from '../context/RegistryActions';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import ErrorBox from '../components/ErrorBox';
import theme from '../config/theme';

class RegistryScreen extends Component {
    static contextType = AppContext;

    componentDidMount() {
        this.loadRegistry();
    }

    loadRegistry = () => {
        fetchRegistry(this.context.dispatch);
    };

    renderItem = ({ item }) => (
        <Card onPress={() => this.props.navigation.navigate('Vehicle', { id: item._id })}>
            <Text style={styles.model}>{item.model || 'Unknown model'}</Text>
            <Text style={styles.vin}>{item.vin}</Text>
        </Card>
    );

    render() {
        const { loading, error, data } = this.context.state.registry;

        if (error) {
            return (
                <View style={styles.center}>
                    <ErrorBox message={error} />
                    <AppButton title="Retry" onPress={this.loadRegistry} />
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
    list: { padding: theme.padding },
    model: { fontSize: 17, fontWeight: 'bold', color: theme.colors.text },
    vin: { fontSize: 13, color: theme.colors.muted, marginTop: 4 },
    center: { flex: 1, padding: theme.padding, justifyContent: 'center' },
    empty: { textAlign: 'center', marginTop: 24, color: theme.colors.text },
});
