import { useEffect, useState } from 'react';
import { View, Text, Button, Linking, Share, StyleSheet } from 'react-native';
import { timeAgo } from '../utils/timeAgo';
import { getSavedNews, saveNews, removeNews } from '../storage/savedNews';

export default function DetailScreen({ route }) {
  // Liste ekranından gönderilen haber
  const { news } = route.params;

  // Bu haber kaydedilmiş mi?
  const [saved, setSaved] = useState(false);

  // Ekran açılınca haberin kayıtlı olup olmadığına bak
  useEffect(() => {
    getSavedNews().then((list) => {
      setSaved(list.some((item) => item.objectID === news.objectID));
    });
  }, []);

  // Kaydet / Kaydedilenlerden çıkar düğmesi
  async function toggleSave() {
    if (saved) {
      await removeNews(news.objectID);
      setSaved(false);
    } else {
      await saveNews(news);
      setSaved(true);
    }
  }

  // Haberin linki yoksa Hacker News'teki kendi sayfasını aç
  const link = news.url || `https://news.ycombinator.com/item?id=${news.objectID}`;

  // Ek kural 9: haberin başlığını ve linkini paylaş
  function shareNews() {
    Share.share({
      message: news.title + '\n' + link,
    });
  }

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

      <View style={styles.button}>
        <Button title="Haberi aç" onPress={() => Linking.openURL(link)} />
      </View>

      <View style={styles.button}>
        <Button title="Paylaş" onPress={shareNews} />
      </View>

      <View style={styles.button}>
        <Button
          title={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          color={saved ? 'red' : 'green'}
          onPress={toggleSave}
        />
      </View>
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
  button: {
    marginTop: 10,
  },
});
