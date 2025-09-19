import { StyleSheet, Text, View } from 'react-native';



export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>This is a modal</Text>
      
        <Text style={styles.text}>Go to home screen</Text>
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
    marginBottom: 10
  },
  text:{
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});
