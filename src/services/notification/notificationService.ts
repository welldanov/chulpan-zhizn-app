import notifee, {
  AndroidImportance,
  AuthorizationStatus,
} from '@notifee/react-native';

export const requestPermission = async () => {
  const settings = await notifee.requestPermission();

  if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
    // console.log('Permission settings:', settings);
  } else {
    // console.log('User declined permissions');
  }
};

export const setupAndroidNotificationChannel = () => {
  notifee
    .createChannel({
      id: 'download',
      name: 'Download',
      lights: false,
      vibration: false,
      importance: AndroidImportance.DEFAULT,
    })
    .catch(e => console.log('Channel error:', e));
};

export const showDownloadProgressNotification = async (
  notificationId: string,
  filename: string,
) => {
  await notifee.displayNotification({
    id: notificationId,
    title: filename,
    body: 'Загрузка файла',
    android: {
      channelId: 'download',
      ongoing: true,
      progress: {
        indeterminate: true,
      },
    },
    ios: {},
  });
};

export const showDownloadSuccessNotification = async (
  notificationId: string,
  filename: string,
  filePath: string,
  mimeType: string,
) => {
  await notifee.displayNotification({
    id: notificationId,
    title: filename,
    body: 'Загрузка файла завершена',
    data: {
      filePath,
      mimeType,
    },
    android: {
      channelId: 'download',
      ongoing: false,
      progress: undefined,
      pressAction: {
        id: 'default',
      },
    },
    ios: {},
  });
};

export const showDownloadErrorNotification = async (
  notificationId: string,
  filename: string,
) => {
  await notifee.displayNotification({
    id: notificationId,
    title: filename,
    body: 'Произошла ошибка',
    android: {
      channelId: 'download',
      ongoing: false,
      progress: undefined,
    },
    ios: {},
  });
};
