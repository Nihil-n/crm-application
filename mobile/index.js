import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRM Mobile App</Text>
      <Text style={styles.subtitle}>Welcome!</Text>
      <Text style={styles.text}>Backend at: http://192.168.1.5:5000</Text>
      <Text style={styles.text}>All errors have been cleared!</Text>
      <StatusBar barStyle="light-content" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 20,
  },
  text: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 8,
  },
});
