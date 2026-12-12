import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen haberler telefonda bu anahtarla saklanır
const KEY = 'savedNews';

// Kaydedilen haberlerin hepsini getir (hiç kayıt yoksa boş dizi)
export async function getSavedNews() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

// Haberi kaydedilenlere ekle
export async function saveNews(news) {
  const list = await getSavedNews();
  list.push(news);
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}

// Haberi kaydedilenlerden çıkar
export async function removeNews(objectID) {
  const list = await getSavedNews();
  const newList = list.filter((item) => item.objectID !== objectID);
  await AsyncStorage.setItem(KEY, JSON.stringify(newList));
}
