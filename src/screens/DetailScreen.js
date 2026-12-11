import { View, Text, Button, Linking, StyleSheet } from 'react-native';
import { timeAgo } from '../utils/timeAgo';

export default function DetailScreen({ route }) {
  // Liste ekranından gönderilen haber
  const { news } = route.params;

  // Haberin linki yoksa Hacker News'teki kendi sayfasını aç
  const link = news.url || `https://news.ycombinator.com/item?id=${news.objectID}`;

  // Tarihi okunur hâle getir (ör. 11.10.2016 18:00:38)
  const date = new Date(news.created_at).toLocaleString('tr-TR');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{news.title}</Text>

      <Text style={styles.label}>Yazar</Text>
      <Text style={styles.value}>{news.author}</Text>

      <Text style={styles.label}>Tarih</Text>
      <Text style={styles.value}>
        {date} ({timeAgo(news.created_at)})
      </Text>

      <Text style={styles.label}>Link</Text>
      <Text style={styles.value}>{link}</Text>

      <Button title="Haberi aç" onPress={() => Linking.openURL(link)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    color: 'gray',
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    marginBottom: 8,
  },
});
