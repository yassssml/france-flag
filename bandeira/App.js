import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

export default function App() {
  return (
  <View style={styles.container}>
      <StatusBar hidden />
      <View style={[styles.faixa, { backgroundColor: '#002654' }]} />
      <View style={[styles.faixa, { backgroundColor: '#FFFFFF' }]} />
      <View style={[styles.faixa, { backgroundColor: '#ED2939' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    flexDirection: 'row',
  },
    faixa: {
    flex: 1, 
    height: '100%',
  },
});
