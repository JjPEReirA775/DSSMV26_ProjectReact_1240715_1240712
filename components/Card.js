import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import theme from '../config/theme';

export default function Card({ children, onPress, selected, disabled, style }) {
    if (onPress) {
        return (
            <Pressable
                onPress={onPress}
                disabled={disabled}
                style={({ pressed }) => [styles.card, selected && styles.selected, pressed && styles.pressed, style]}
            >
                {children}
            </Pressable>
        );
    }
    return <View style={[styles.card, selected && styles.selected, style]}>{children}</View>;
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.card,
        borderWidth: 1,
        borderColor: theme.colors.cardBorder,
        borderRadius: theme.radius,
        padding: 14,
        marginBottom: 10,
    },
    selected: { borderColor: theme.colors.primary, backgroundColor: theme.colors.selectedBg },
    pressed: { opacity: 0.85 },
});
