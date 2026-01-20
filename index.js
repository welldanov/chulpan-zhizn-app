/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

import { onBackgroundEventHandler } from './src/services/notification/notificationEvents';
import { setupAndroidNotificationChannel } from './src/services/notification/notificationService';
import { isAndroid } from './src/utils/isAndroid';

function initialAppSetup() {
  // Android Channel, Background Event Handler
  if (isAndroid) {
    setupAndroidNotificationChannel();
  }

  onBackgroundEventHandler();
}

initialAppSetup();

AppRegistry.registerComponent(appName, () => App);
