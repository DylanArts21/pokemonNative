import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

// Helper untuk ubah teks jadi capital
const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

export default function PokemonDetails() {
  const params = useLocalSearchParams();

  const name = params.name?.toString() || 'Unknown';
  const image = params.image?.toString();
  const types = params.types?.toString() || 'Unknown';
  const height = params.height?.toString() || '-';
  const weight = params.weight?.toString() || '-';
  const stats = params.stats ? JSON.parse(params.stats as string) : [];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{capitalize(name)}</Text>

      {image && (
        <Image
          source={{ uri: image }}
          style={styles.image}
          resizeMode='contain'
        />
      )}

      <View style={styles.info}>
        <Text style={styles.label}>Type:</Text>
        <Text style={styles.value}>{types}</Text>

        <Text style={styles.label}>Height:</Text>
        <Text style={styles.value}>{height}</Text>

        <Text style={styles.label}>Weight:</Text>
        <Text style={styles.value}>{weight}</Text>
      </View>

      <Text style={styles.label}>Stats:</Text>
      {stats.map((s: any, index: number) => (
        <View key={index} style={styles.statItem}>
          <Text style={styles.statName}>{capitalize(s.stat.name)}</Text>
          <Text style={styles.statValue}>{s.base_stat}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 10,
    textTransform: 'capitalize',
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 20,
  },
  info: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: '#555',
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: '#fff',
    padding: 10,
    marginTop: 5,
    borderRadius: 8,
  },
  statName: {
    fontWeight: '600',
  },
  statValue: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
});
