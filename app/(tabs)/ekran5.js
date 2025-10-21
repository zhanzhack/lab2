import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Ekran5() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ekran 5 — Postęp</Text>
      <Text style={styles.text}>Zwyciężyłeś! Kontynuuj swoją drogę.</Text>
      <Link href="./wygrana" style={styles.link}>Przejść do ekranu finałowego</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#25292e', justifyContent:'center', alignItems:'center', padding:20 },
  title: { color:'#fff', fontSize:20, marginBottom:8 },
  text: { color:'#fff', marginBottom:12 },
  link: { color:'#fff', textDecorationLine:'underline' }
});
