import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { timeAgo } from '../utils/timeAgo';

// Varyant b: JavaScript haberleri
const API_URL = 'https://hn.algolia.com/api/v1/search?tags=story&query=javascript';

export default function ListScreen({ navigation }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(''); // arama kutusundaki yazı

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

  // Arama: iki tarafı da küçük harfe çevirip karşılaştır (büyük/küçük harfe duyarsız)
  const filteredNews = news.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  // Listedeki her satır; dokununca haberi parametre olarak Detay ekranına gönder
  function renderItem({ item }) {
    return (
      <TouchableOpacity
        style={styles.row}
        onPress={() => navigation.navigate('Detay', { news: item })}
      >
        {/* 500 ve üstü puan alan haberlere "Popüler" rozeti */}
        {item.points >= 500 && <Text style={styles.badge}>Popüler</Text>}

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.info}>
          ▲ {item.points} puan · 💬 {item.num_comments} yorum · {timeAgo(item.created_at)}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Haberlerde ara..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredNews}
        keyExtractor={(item) => item.objectID}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchInput: {
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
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
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'orange',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginBottom: 4,
  },
});
