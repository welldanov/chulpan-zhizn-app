import { Linking } from 'react-native';

export const openYandexMaps = async (id: number) => {
  const appUrl = `yandexmaps://maps.yandex.ru/?oid=${id}`;
  const webUrl = `https://yandex.ru/maps/org/${id}`;

  try {
    const supported = await Linking.canOpenURL(appUrl);

    if (supported) {
      await Linking.openURL(appUrl);
    } else {
      await Linking.openURL(webUrl);
    }
  } catch (error) {
    console.log('Не удалось открыть Яндекс Карты: ', error);
  }
};
