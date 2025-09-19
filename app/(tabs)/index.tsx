import React from 'react';
import { StyleSheet, Text, View } from 'react-native';



export default function HomeScreen() {
  return (
    
      <View style={styles.container}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.text}>
         This is the Home tab. Customize it with dashboard.
          </Text>
        
      </View>
      
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title:{
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10
  },
  text:{
    fontSize: 16,
    color: '#333',
    textAlign: 'center'
  },
});
