import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import theme from '../config/theme';

export default function AppButton({ title, onPress, disabled, danger, selected, style }) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.button,
                danger && styles.danger,
                selected && styles.selected,
                pressed && styles.pressed,
                disabled && !selected && styles.disabled,
                style,
            ]}
        >
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.radius,
        paddingVertical: 16,
        paddingHorizontal: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    danger: { backgroundColor: theme.colors.danger },
    selected: { borderColor: theme.colors.primaryText },   // resposta escolhida (Yes/No)
    pressed: { opacity: 0.85 },
    disabled: { opacity: 0.4 },
    text: { color: theme.colors.primaryText, fontSize: 17, fontWeight: '600' },
});
