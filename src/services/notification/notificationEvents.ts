import notifee, { EventType } from '@notifee/react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

import { isAndroid } from '@/utils/isAndroid.ts';

export const onBackgroundEventHandler = () => {
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;

    if (type === EventType.PRESS && pressAction?.id === 'default') {
      if (isAndroid) {
        await ReactNativeBlobUtil.android
          .actionViewIntent(
            String(notification?.data?.filePath),
            String(notification?.data?.mimeType),
          )
          .catch(e => {
            console.log('index.js: ', e);
          });
      } else {
        // Don't work for IOS because is not allow work on background
        await ReactNativeBlobUtil.ios
          .openDocument(String(notification?.data?.filePath))
          .catch(e => {
            console.log('index.js: ', e);
          });
      }

      await notifee.cancelNotification(String(notification?.id));
    }
  });
};

export const onForegroundEventHandler = () => {
  return notifee.onForegroundEvent(async ({ type, detail }) => {
    switch (type) {
      case EventType.PRESS:
        if (detail.pressAction?.id === 'default') {
          const { notification } = detail;

          if (isAndroid) {
            await ReactNativeBlobUtil.android
              .actionViewIntent(
                String(notification?.data?.filePath),
                String(notification?.data?.mimeType),
              )
              .catch(e => {
                console.log('App.tsx: ', e);
              });
          } else {
            await ReactNativeBlobUtil.ios
              .openDocument(String(notification?.data?.filePath))
              .catch(e => {
                console.log('App.tsx: ', e);
              });
          }
        }
    }
  });
};
