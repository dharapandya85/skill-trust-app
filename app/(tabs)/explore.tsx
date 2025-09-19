import React from 'react';
import { StyleSheet, Text, View } from 'react-native';



export default function ExploreScreen() {
  return (
      <View style={styles.container}>
        <Text
          style={styles.title}>
            Explore
          </Text>
        <Text
          style={styles.text}>
            This is the Explore tab. Add your discovery features here.
          </Text>
      </View>
      
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title:{
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
  },
  text:{
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});
