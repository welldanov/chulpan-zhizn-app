import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';

export const Award = () => {
  return (
    <PlainContainer spacing={'none'} style={{ position: 'relative' }}>
      <View style={styles.verticalStrip} />
      <PlainContainer spacing={'ml'}>
        <View style={styles.awardContainer}>
          <Image source={require('@/assets/img/award.png')} />
          <StyledText color={COLORS.navy}>
            «Лучшая региональная{'\n'}страховая организация»
          </StyledText>
        </View>
        <StyledText size={'small'} color={COLORS.navy}>
          В марте 2011 года Страховая компания «Чулпан-Жизнь» стала победителем
          Поволжской национальной премии в области страхования «Серебряный зонт»
          в главной номинации - «Лучшая региональная страховая организация»
        </StyledText>
      </PlainContainer>
    </PlainContainer>
  );
};

const styles = StyleSheet.create({
  verticalStrip: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: COLORS.yellow,
    zIndex: 1,
  },
  awardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACINGS.m,
    marginBottom: SPACINGS.s,
  },
});
