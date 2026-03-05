import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { styles } from './css/style';
import { Link } from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>

      <Link href="/dashboard" style={styles.btn}>
        Dashboard
      </Link>

      <StatusBar style="auto" />
    </View>
  );
}