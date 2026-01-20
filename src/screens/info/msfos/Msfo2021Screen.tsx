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
    title: 'Консолидированная финансовая отчетность за 2021 год',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_CONSOLIDATED_FS_2021,
        filename: 'Консолидированная_финансовая_отчетность_2021',
        extension: 'pdf',
      }),
  },
  {
    title: 'Аудиторское заключение',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2021,
        filename: 'МСФО_Аудиторское_заключение_2021',
        extension: 'pdf',
      }),
  },
  {
    title: 'Примечания к финансовой консолидированной отчетности за 2021 год',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2021,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2021',
        extension: 'pdf',
      }),
  },
];

export const Msfo2021Screen = () => {
  return (
    <ScreenLayout title={'Отчетность по МСФО за 2021 год'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText weight={'medium'} size={'medium'}>
            Отчетность по МСФО за 2021 год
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
