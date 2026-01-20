import React from 'react';
import { View } from 'react-native';

import { SPACINGS } from '@/constants';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';
import { downloadFile } from '@/services/downloadFile.ts';

const files: { title: string; onPress: () => {} }[] = [
  {
    title: 'Отчетность по МСФО за 2024 год',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_MSFO_2024,
        filename: 'АЗ_СК_ЧЖ_МСФО_2024',
        extension: 'zip',
      }),
  },
];

export const Msfo2024Screen = () => {
  return (
    <ScreenLayout title={'Отчетность по МСФО за 2024 год'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText weight={'medium'} size={'medium'}>
            Отчетность по МСФО за 2024 год
          </StyledText>
          <View style={{ marginTop: SPACINGS.m, gap: SPACINGS.s }}>
            {files.map((file, index) => (
              <DownloadCard
                key={index}
                title={file.title}
                onPress={file.onPress}
              />
            ))}
          </View>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
