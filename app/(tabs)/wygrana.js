import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Wygrana() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wygrana</Text>
      <Text style={styles.text}>Gratulacje – ukończyłeś grę. :)</Text>
      <Link href="./index" style={styles.link}>Wrócić na początek</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#25292e', justifyContent:'center', alignItems:'center', padding:20},
  title:{ color:'#fff', fontSize:24, marginBottom:8},
  text:{ color:'#fff', marginBottom:12},
  link:{ color:'#fff', textDecorationLine:'underline'}
});
