import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../config/theme';

export default function ErrorBox({ message }) {
    if (!message) return null;
    return (
        <View style={styles.box}>
            <Text style={styles.text}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    box: {
        backgroundColor: 'rgba(255,255,255,0.92)',
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.danger,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
    },
    text: { color: theme.colors.danger },
});
