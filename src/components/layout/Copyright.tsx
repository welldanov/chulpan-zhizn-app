import React from 'react';
import { StyleSheet, View } from 'react-native';

import { StyledText } from '@/components/text/StyledText.tsx';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

type CopyrightProps = {
  weight?: 'regular' | 'medium' | 'bold' | 'light';
  size?: 'extra-small' | 'small' | 'regular' | 'medium' | 'big';
  color?: string;
};

export const Copyright: React.FC<CopyrightProps> = ({
  weight = 'regular',
  size = 'extra-small',
  color = COLORS.black,
}) => {
  return (
    <View style={styles.copyright}>
      <StyledText weight={weight} size={size} color={color} style={{textAlign: 'center'}}>
        Общество с ограниченной ответственностью Страховая{'\n'}
        компания "Чулпан-Жизнь". Все права защищены 2025 г.{'\n'}
        Дата и время последних изменений{'\n'}в приложении: 25.12.2024 15:21
      </StyledText>
    </View>
  );
};

const styles = StyleSheet.create({
  copyright: {
    paddingTop: SPACINGS.m,
  }
})
