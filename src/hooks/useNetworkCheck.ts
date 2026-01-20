import { useCallback, useContext } from 'react';
import { NetworkContext } from '@/providers/NetworkProvider.tsx';

export const useNetworkCheck = () => {
  const { isOnline, triggerAttention } = useContext(NetworkContext);

  return useCallback(
    (action?: () => void) => () => {
      if (!isOnline) {
        triggerAttention();
        return;
      }
      if (action) action();
    },
    [isOnline, triggerAttention],
  );
};
