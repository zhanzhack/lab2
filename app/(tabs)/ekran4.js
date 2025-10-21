import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Ekran4() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ekran 4 — Porażka</Text>
      <Text style={styles.text}>Przegrałeś w walce. Spróbuj jeszcze raz!</Text>

      <Link href="./ekran3" style={styles.link}>Wróć i rzuć ponownie</Link>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#25292e', justifyContent:'center', alignItems:'center', padding:20 },
  title: { color:'#fff', fontSize:20, marginBottom:8 },
  text: { color:'#fff', marginBottom:12 },
  link: { color:'#fff', textDecorationLine:'underline' }
});
