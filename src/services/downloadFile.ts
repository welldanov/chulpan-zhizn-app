import ReactNativeBlobUtil from 'react-native-blob-util';

import {
  requestPermission,
  showDownloadErrorNotification,
  showDownloadProgressNotification,
  showDownloadSuccessNotification,
} from '@/services/notification/notificationService.ts';

import { isAndroid } from '@/utils/isAndroid.ts';
import { getMimeType } from '@/utils/getMimeType.ts';

interface downloadFileProps {
  url: string;
  filename: string;
  extension: string;
}

export const downloadFile = async ({
  url,
  filename,
  extension,
}: downloadFileProps) => {
  try {
    const fullFilename = `${filename}.${extension}`;
    const notificationId = `${filename}-${Date.now()}`;
    let progressShown = false;

    await requestPermission();

    const androidConfig = {
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: false,
        title: fullFilename,
        path: `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${fullFilename}`,
        mediaScannable: true,
      },
    };

    const iosConfig = {
      fileCache: true,
      path: `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/${fullFilename}`,
    };

    ReactNativeBlobUtil.config(isAndroid ? androidConfig : iosConfig)
      .fetch('GET', url)
      .progress(() => {
        if (!progressShown) {
          progressShown = true;
          showDownloadProgressNotification(notificationId, fullFilename);
        }
      })
      .then(async res => {
        const mimeType: string = getMimeType(extension);
        let filePath = res.path();

        if (isAndroid) {
          filePath = await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
            {
              name: filename,
              parentFolder: '',
              mimeType,
            },
            'Download',
            res.path(),
          );
          res.flush();
        } else {
          await ReactNativeBlobUtil.ios.openDocument(res.path());
        }
        console.log(filePath);
        await showDownloadSuccessNotification(
          notificationId,
          fullFilename,
          filePath,
          mimeType,
        );
      })
      .catch(e => {
        showDownloadErrorNotification(notificationId, fullFilename);
        console.log(`ReactNativeBlobUtil: ${e}`);
      });
  } catch (e) {
    console.log(`Function: ${e}`);
  }
};
