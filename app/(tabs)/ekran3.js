import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Button, Image, StyleSheet, Text, View } from 'react-native';

// 🔹 1. Імпортуємо всі картинки наперед
const diceImages = {
  1: require('../../assets/images/dice1.png'),
  2: require('../../assets/images/dice2.png'),
  3: require('../../assets/images/dice3.png'),
  4: require('../../assets/images/dice4.png'),
  5: require('../../assets/images/dice5.png'),
  6: require('../../assets/images/dice6.png'),
};           

export default function Ekran3() {
  const [player, setPlayer] = useState(null);
  const [enemy, setEnemy] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function rollDice() {
    setLoading(true);

    setTimeout(() => {
      const p = Math.floor(Math.random() * 6) + 1;
      const e = Math.floor(Math.random() * 6) + 1;

      setPlayer(p);
      setEnemy(e);
      setLoading(false);

      if (p > e) {
        setTimeout(() => router.push('./wygrana'), 1000);
      } else if (p < e) {
        setTimeout(() => router.push('./ekran4'), 1000);
      }
    }, 1200);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ekran 3 — Rzut kostką 🎲</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#00ffcc" />
      ) : (
        <View style={styles.diceRow}>
          <View style={styles.dice}>
            <Text style={styles.label}>Ty:</Text>
            {player ? (
              <Image source={diceImages[player]} style={styles.image} />
            ) : (
              <Text style={styles.value}>-</Text>
            )}
          </View>

          <View style={styles.dice}>
            <Text style={styles.label}>Wróg:</Text>
            {enemy ? (
              <Image source={diceImages[enemy]} style={styles.image} />
            ) : (
              <Text style={styles.value}>-</Text>
            )}
          </View>
        </View>
      )}

      <View style={{ marginTop: 20 }}>
        <Button title="Rzuć kostką" onPress={rollDice} />
      </View>

      <View style={{ marginTop: 20 }}>
        <Link href="./index" style={styles.link}>
          ← Powrót na pierwszy ekran
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#25292e', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 20, marginBottom: 20 },
  diceRow: { flexDirection: 'row', justifyContent: 'space-around', width: '80%' },
  dice: { alignItems: 'center' },
  label: { color: '#fff', marginBottom: 8 },
  image: { width: 90, height: 90 },
  value: { color: '#fff', fontSize: 22 },
  link: { color: '#00ffff', textDecorationLine: 'underline', marginTop: 10 },
});
