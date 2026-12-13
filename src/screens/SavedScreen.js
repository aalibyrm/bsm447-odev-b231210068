import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getSavedNews } from '../storage/savedNews';

export default function SavedScreen({ navigation }) {
  const [savedNews, setSavedNews] = useState([]);

  // Sekmeye her gelindiğinde kayıtları telefondan yeniden oku
  // (Detay'da kaydet/çıkar yapılınca liste güncel kalsın diye)
  useFocusEffect(
    useCallback(() => {
      getSavedNews().then((list) => setSavedNews(list));
    }, [])
  );

  // Hiç kayıt yoksa
  if (savedNews.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Henüz kaydedilen haber yok</Text>
      </View>
    );
  }

  // Her satır; dokununca aynı Detay ekranı açılır
  function renderItem({ item }) {
    return (
      <TouchableOpacity
        style={styles.row}
        onPress={() => navigation.navigate('Detay', { news: item })}
      >
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.info}>
          ▲ {item.points} puan · 💬 {item.num_comments} yorum
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <FlatList
      data={savedNews}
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
