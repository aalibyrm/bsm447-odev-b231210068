import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

// Varyant b: JavaScript haberleri
const API_URL = 'https://hn.algolia.com/api/v1/search?tags=story&query=javascript';

export default function ListScreen() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ekran ilk açıldığında haberleri bir kez çek
  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setNews(data.hits); // haberler "hits" dizisinin içinde geliyor
        setLoading(false);
      })
      .catch(() => {
        setLoading(false); // hata olsa da göstergeyi kapat
      });
  }, []);

  // Veri gelene kadar dönen gösterge
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  // Listedeki her satır
  function renderItem({ item }) {
    return (
      <View style={styles.row}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.info}>
          ▲ {item.points} puan · 💬 {item.num_comments} yorum
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={news}
      keyExtractor={(item) => item.objectID}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  info: {
    marginTop: 4,
    color: 'gray',
  },
});
