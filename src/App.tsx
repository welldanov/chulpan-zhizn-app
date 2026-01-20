import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { NetworkProvider } from '@/providers/NetworkProvider.tsx';
import { CustomStatusBar } from '@/components/statusBar/CustomStatusBar.tsx';
import { AppNavigator } from '@/navigation';

import { onForegroundEventHandler } from '@/services/notification/notificationEvents.ts';

function App() {
  useEffect(() => {
    return onForegroundEventHandler();
  }, []);

  return (
    <SafeAreaProvider>
      <NetworkProvider>
        <CustomStatusBar />
        <AppContent />
      </NetworkProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'left', 'right', 'bottom']}
    >
      <AppNavigator />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
