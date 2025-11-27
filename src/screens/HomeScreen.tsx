import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { PremiumButton } from '../components/PremiumButton';
import { useAuthStore } from '../store/authStore';

export const HomeScreen = () => {
    const { user, signOut, isLoading } = useAuthStore();

    return (
        <GradientBackground>
            <View style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.greeting}>Welcome,</Text>
                    <Text style={styles.name}>{user?.displayName || user?.email || 'User'}</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Your Dashboard</Text>
                        <Text style={styles.cardText}>You are successfully logged in.</Text>
                    </View>
                </View>

                <View style={styles.footer}>
                    <PremiumButton
                        title="Sign Out"
                        onPress={signOut}
                        loading={isLoading}
                        variant="secondary"
                    />
                </View>
            </View>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'space-between',
    },
    content: {
        marginTop: 60,
    },
    greeting: {
        fontSize: 24,
        color: '#aaa',
        marginBottom: 4,
    },
    name: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 40,
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    cardText: {
        fontSize: 16,
        color: '#ccc',
    },
    footer: {
        marginBottom: 20,
    },
});
