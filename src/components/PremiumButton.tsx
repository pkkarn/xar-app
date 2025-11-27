import React from 'react';
import { StyleSheet, TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface PremiumButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'secondary';
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
    title,
    loading,
    variant = 'primary',
    style,
    disabled,
    ...props
}) => {
    const isPrimary = variant === 'primary';

    const content = (
        <TouchableOpacity
            disabled={disabled || loading}
            style={[
                styles.buttonContainer,
                !isPrimary && styles.secondaryButton,
                disabled && styles.disabled,
                style
            ]}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={isPrimary ? '#000' : '#fff'} />
            ) : (
                <Text style={[
                    styles.text,
                    isPrimary ? styles.primaryText : styles.secondaryText
                ]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );

    if (isPrimary && !disabled) {
        return (
            <LinearGradient
                colors={['#4ADE80', '#22c55e']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.gradient, style]}
            >
                {content}
            </LinearGradient>
        );
    }

    return content;
};

const styles = StyleSheet.create({
    gradient: {
        borderRadius: 16,
        width: '100%',
        marginVertical: 10,
    },
    buttonContainer: {
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        width: '100%',
    },
    secondaryButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        marginVertical: 10,
    },
    disabled: {
        opacity: 0.7,
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    primaryText: {
        color: '#000',
    },
    secondaryText: {
        color: '#fff',
    },
});
