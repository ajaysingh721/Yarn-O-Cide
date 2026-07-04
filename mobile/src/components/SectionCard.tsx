import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SectionCardProps {
    title: string;
    children: ReactNode;
}

export function SectionCard({ title, children }: SectionCardProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#ececec',
        padding: 14,
        marginBottom: 12,
    },
    title: {
        color: '#101828',
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 10,
    },
});
