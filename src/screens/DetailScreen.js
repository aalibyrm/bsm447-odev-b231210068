import { View, Text, StyleSheet } from 'react-native';

// Seçilen haberin ayrıntısı burada gösterilecek
export default function DetailScreen() {
  return (
    <View style={styles.container}>
      <Text>Detay ekranı</Text>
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
