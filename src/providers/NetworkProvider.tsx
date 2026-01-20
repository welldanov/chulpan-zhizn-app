import React, { createContext, useEffect, useRef, useState } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import {
  AnimatedHeaderBanner,
  AnimatedNetworkBannerProps,
} from '@/components/headerBanner/AnimatedHeaderBanner.tsx';

import { useNetwork } from '@/hooks/useNetwork';

interface NetworkContextType {
  isOnline: boolean | null;
  triggerAttention: () => void;
}

type BannerVariant = AnimatedNetworkBannerProps['variant'];

export const NetworkContext = createContext<NetworkContextType>({
  isOnline: true,
  triggerAttention: () => {},
});

export const NetworkProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const isOnline = useNetwork();
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<BannerVariant>('error');

  const opacity = useSharedValue<number>(0);
  const colorProgress = useSharedValue<number>(0);

  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevOnlineRef = useRef<boolean | null>(null);

  const triggerAttention = () => {
    if (!visible) return;

    colorProgress.value = 0;
    colorProgress.value = withTiming(1, { duration: 240 }, () => {
      colorProgress.value = withTiming(0, { duration: 240 });
    });
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    // if (isOnline === null) return;

    const prev = prevOnlineRef.current;

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    if (prev === null) {
      prevOnlineRef.current = isOnline;

      if (isOnline === false) {
        setVariant('error');
        setVisible(true);
        opacity.value = withTiming(1, { duration: 250 });
      }

      return;
    }

    if (isOnline === false && prev) {
      setVariant('error');
      if (!visible) setVisible(true);
      opacity.value = withTiming(1, { duration: 250 });
    }

    if (isOnline === true && !prev) {
      setVariant('success');
      if (!visible) setVisible(true);
      opacity.value = withTiming(1, { duration: 250 });

      hideTimerRef.current = setTimeout(() => {
        hideTimerRef.current = null;
        opacity.value = withTiming(0, { duration: 250 });

        setTimeout(() => {
          setVisible(false);
        }, 250);

        hideTimerRef.current = null;
      }, 1000);
    }

    prevOnlineRef.current = isOnline;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOnline]);

  return (
    <NetworkContext.Provider value={{ isOnline, triggerAttention }}>
      {children}
      {visible && (
        <AnimatedHeaderBanner
          variant={variant}
          opacity={opacity}
          colorProgress={colorProgress}
        />
      )}
    </NetworkContext.Provider>
  );
};
