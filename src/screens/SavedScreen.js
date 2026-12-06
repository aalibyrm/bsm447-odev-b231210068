import { View, Text, StyleSheet } from 'react-native';

// Kaydedilen haberler burada gösterilecek
export default function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text>Kaydedilenler ekranı</Text>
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
