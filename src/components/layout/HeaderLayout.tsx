import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { HEADER_HEIGHT, SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { StyledText } from '@/components/text/StyledText.tsx';
import { ScalePressIcon } from '@/components/icon/ScalePressIcon.tsx';
import { PlainIcon } from '@/components/icon/PlainIcon.tsx';

export type HeaderLayoutProps = {
  isInitialScreen?: boolean;
  onPressNotifications?: () => void;
  title?: string;
};

export const HeaderLayout: React.FC<HeaderLayoutProps> = ({
  isInitialScreen = false,
  onPressNotifications,
  title = '',
}) => {
  const navigation = useNavigation();

  const close = () => navigation.goBack();

  return (
    <View style={styles.header}>
      <View style={styles.leftSide}>
        {!isInitialScreen && (
          <View style={{ marginTop: 3 }}>
            <PlainIcon
              iconName={'arrow-back-outline'}
              iconFamily={'ionicons'}
              iconSize={'medium'}
              spacing={'xs'}
              onPress={close}
            />
          </View>
        )}
        <StyledText
          weight={'medium'}
          size={'big'}
          color={COLORS.white}
          numberOfLines={1}
          ellipsizeMode="tail"
          style={styles.styledText}
        >
          {title}
        </StyledText>
      </View>
      {isInitialScreen && (
        <ScalePressIcon
          iconName={'notifications'}
          iconSize={'small'}
          spacing={'s'}
          onPress={onPressNotifications}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    height: HEADER_HEIGHT,
    backgroundColor: 'transparent',
    paddingHorizontal: SPACINGS.m,
    paddingVertical: SPACINGS.s,
  },
  leftSide: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  styledText: {
    flexShrink: 1,
  },
});
