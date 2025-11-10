import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// Fungsi helper untuk ambil gambar aman (PNG)
const getPokemonImage = (pokemon: any) => {
  return (
    pokemon?.sprites?.other?.home?.front_default ||
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png'
    // pokemon.sprites.other.home.front_default
  );
};

export default function PokemonSearch() {
  const [query, setQuery] = useState('');
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchPokemon = async () => {
    if (!query.trim()) return;
    Keyboard.dismiss();
    setLoading(true);
    setError('');
    setPokemon(null);

    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`
      );
      if (!res.ok) throw new Error('Pokémon tidak ditemukan!');
      const data = await res.json();
      setPokemon(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#f8f8f8' }}
      contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.container}>
        <Text style={styles.title}>Find Pokémon</Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder='Enter Pokémon name'
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={searchPokemon}
            autoCapitalize='none'
          />

          <TouchableOpacity style={styles.button} onPress={searchPokemon}>
            <Text style={styles.buttonText}>Cari</Text>
          </TouchableOpacity>
          {/* ini link ke modal */}
        </View>
        <Link href='/modal' asChild>
          <TouchableOpacity style={{ marginTop: 10 }}>
            <Text>Open Modal</Text>
          </TouchableOpacity>
        </Link>

        {/*  */}
        {loading && (
          <ActivityIndicator
            size='large'
            color='#007AFF'
            style={{ marginTop: 20 }}
          />
        )}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {pokemon && (
          <Link
            href={{
              pathname: '/(tabs)/details',
              params: {
                name: pokemon.name,
                image: getPokemonImage(pokemon),
                types: pokemon.types.map((t: any) => t.type.name).join(', '),
                height: pokemon.height,
                weight: pokemon.weight,
                stats: JSON.stringify(pokemon.stats),
              },
            }}
            asChild>
            <TouchableOpacity style={styles.card}>
              <Image
                source={{ uri: getPokemonImage(pokemon) }}
                style={styles.image}
                resizeMode='contain'
              />
              <Text style={styles.name}>{pokemon.name}</Text>
              <Text>
                Type: {pokemon.types.map((t: any) => t.type.name).join(', ')}
              </Text>
              <Text>Height: {pokemon.height}</Text>
              <Text>Weight: {pokemon.weight}</Text>

              <Text style={styles.linkText}>More Details</Text>
            </TouchableOpacity>
          </Link>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f8f8',
    alignItems: 'center',
    height: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  input: {
    flex: 1,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  button: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    marginTop: 30,
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',

    // hilangkan border merah lama
    borderWidth: 0,

    // ✨ Bayangan halus modern (iOS + Android)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8, // penting untuk Android
  },

  image: {
    width: 250,
    height: 250,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    textTransform: 'capitalize',
  },
  error: {
    color: 'red',
    marginTop: 15,
    fontWeight: 'bold',
  },
  linkText: {
    color: '#007AFF',
    fontWeight: 'bold',
    marginTop: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 10,
  },
});
