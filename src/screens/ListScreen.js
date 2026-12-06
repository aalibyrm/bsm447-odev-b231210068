import { View, Text, StyleSheet } from 'react-native';

// Haber listesi burada gösterilecek
export default function ListScreen() {
  return (
    <View style={styles.container}>
      <Text>Liste ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
