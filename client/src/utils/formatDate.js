export const formatPostDate = (dateString, language = 'AZ') => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  // Future date check
  if (diffInSeconds < 0) {
    const localeMap = { AZ: 'az-AZ', EN: 'en-US', RU: 'ru-RU' };
    return date.toLocaleDateString(localeMap[language] || 'az-AZ', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  if (diffInSeconds < 60) {
    return language === 'AZ' ? 'İndicə' : (language === 'RU' ? 'Только что' : 'Just now');
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return language === 'AZ' 
      ? `${diffInMinutes} dəqiqə əvvəl` 
      : (language === 'RU' ? `${diffInMinutes} мин. назад` : `${diffInMinutes} mins ago`);
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return language === 'AZ' 
      ? `${diffInHours} saat əvvəl` 
      : (language === 'RU' ? `${diffInHours} ч. назад` : `${diffInHours} hours ago`);
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) {
    return language === 'AZ' ? 'Dünən' : (language === 'RU' ? 'Вчера' : 'Yesterday');
  }
  if (diffInDays < 7) {
    return language === 'AZ' 
      ? `${diffInDays} gün əvvəl` 
      : (language === 'RU' ? `${diffInDays} дн. назад` : `${diffInDays} days ago`);
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return language === 'AZ' 
      ? `${diffInWeeks} həftə əvvəl` 
      : (language === 'RU' ? `${diffInWeeks} нед. назад` : `${diffInWeeks} weeks ago`);
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return language === 'AZ' 
      ? `${diffInMonths} ay əvvəl` 
      : (language === 'RU' ? `${diffInMonths} мес. назад` : `${diffInMonths} months ago`);
  }

  const diffInYears = Math.floor(diffInDays / 365);
  return language === 'AZ' 
    ? `${diffInYears} il əvvəl` 
    : (language === 'RU' ? `${diffInYears} г. назад` : `${diffInYears} years ago`);
};
