import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { ScalePressIcon } from '@/components/icon/ScalePressIcon.tsx';

type DownloadCardProps = {
  title: string;
  onPress?: () => void;
};

const ORIGINAL_HEIGHT = 55;

export const DownloadCard: React.FC<DownloadCardProps> = ({
  title,
  onPress,
}) => {
  const [expanded, setExpanded] = useState(false);
  const maxHeight = useSharedValue(ORIGINAL_HEIGHT);

  const toggle = () => {
    const next = !expanded;

    if (next) {
      setExpanded(true);
      maxHeight.value = withTiming(200, { duration: 200 });
    } else {
      maxHeight.value = withTiming(ORIGINAL_HEIGHT, { duration: 200 });

      setTimeout(() => {
        setExpanded(false);
      }, 180);
    }
  };

  const containerStyle = useAnimatedStyle(() => ({
    maxHeight: maxHeight.value,
    overflow: 'hidden',
  }));

  return (
    <PlainContainer
      spacing={'s'}
      color={COLORS.blueT05}
      style={[styles.container, containerStyle]}
    >
      <Pressable style={styles.textWrapper} onPress={toggle}>
        <StyledText
          size={'small'}
          weight={'medium'}
          color={COLORS.blue}
          numberOfLines={expanded ? undefined : 2}
          ellipsizeMode="tail"
        >
          {title}
        </StyledText>
      </Pressable>
      <View style={styles.iconWrapper}>
        <ScalePressIcon
          iconSize={'small'}
          iconName={'arrow-down-outline'}
          spacing={'s'}
          color={COLORS.white}
          bgColor={COLORS.lightBlue}
          onPress={onPress}
        />
      </View>
    </PlainContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.lightBlue,
    borderRadius: 15,
    gap: SPACINGS.m,
  },
  textWrapper: {
    flex: 1,
    paddingLeft: SPACINGS.s,
    justifyContent: 'center',
  },
  iconWrapper: {
    alignSelf: 'flex-start',
  },
});
