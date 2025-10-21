import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function PersonalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>To jest mój ekran z danymi osobowymi</Text>
      <Link href="./index" style={styles.button}>
        Wróć na pierwszy ekran
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
  },
  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});
