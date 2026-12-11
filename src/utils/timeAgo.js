// Verilen tarihin şu andan ne kadar önce olduğunu yazıya çevirir
// Örnek: "5 dakika önce", "3 saat önce", "2 gün önce", "4 yıl önce"
export function timeAgo(dateString) {
  const diff = Date.now() - new Date(dateString).getTime(); // fark (milisaniye)

  const minutes = Math.floor(diff / 1000 / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const years = Math.floor(days / 365);

  if (minutes < 60) return minutes + ' dakika önce';
  if (hours < 24) return hours + ' saat önce';
  if (days < 365) return days + ' gün önce';
  return years + ' yıl önce';
}
