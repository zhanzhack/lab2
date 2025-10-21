import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>To jest mój pierwszy ekran (Ekran 1)</Text>

      <Link href="./personal" style={styles.button}>Iść do Ekranu 2</Link>
      <Link href="./ekran3" style={styles.button}>Iść do Ekranu 3 (Walka)</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#25292e', alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', marginBottom: 12 },
  button: { fontSize: 20, textDecorationLine: 'underline', color: '#fff', marginVertical: 6 },
});
