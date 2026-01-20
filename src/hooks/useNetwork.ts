import { useState, useEffect } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

NetInfo.configure({
  useNativeReachability: false,
  reachabilityUrl: 'https://captive.apple.com/hotspot-detect.html',
  reachabilityTest: async response => response.status === 200,
  reachabilityShortTimeout: 5 * 1000,
  reachabilityRequestTimeout: 15 * 1000,
  reachabilityShouldRun: () => true,
});

export const useNetwork = () => {
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  console.log(isOnline);
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      if (state.isInternetReachable === null) {
        return;
      }

      const online =
        Boolean(state.isConnected) && Boolean(state.isInternetReachable);

      setIsOnline(online);
    });

    return () => unsubscribe();
  }, []);

  return isOnline;
};
