import React from 'react';
import { StyleSheet, View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScalePressContainer } from '@/components/container/ScalePressContainer.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainIcon } from '@/components/icon/PlainIcon.tsx';

type LinkCardProps = {
  title: string;
  isNetworkRequired?: boolean;
  onPress: () => void;
};

export const LinkCard: React.FC<LinkCardProps> = ({
  title,
  isNetworkRequired = true,
  onPress,
}) => {
  return (
    <ScalePressContainer
      spacing={'s'}
      isNetworkRequired={isNetworkRequired}
      color={COLORS.blueT05}
      style={styles.container}
      onPress={onPress}
    >
      <View style={styles.textWrapper}>
        <StyledText
          size={'small'}
          weight={'medium'}
          color={COLORS.blue}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {title}
        </StyledText>
      </View>
      <View style={{paddingVertical: 6}}>
        <PlainIcon
          iconName={'chevron-forward-outline'}
          iconFamily={'ionicons'}
          iconSize={'medium'}
          spacing={'none'}
          color={COLORS.blue}
        />
      </View>

    </ScalePressContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
});
