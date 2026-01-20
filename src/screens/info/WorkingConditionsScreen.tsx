import React from 'react';
import { View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';
import { downloadFile } from '@/services/downloadFile.ts';

const files: { title: string; onPress: () => {} }[] = [
  {
    title: 'Результаты проведения специальной оценки условий труда в 2018 году',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_WORKING_CONDITIONS_RESULT_2018,
        filename:
          'Результаты_проведения_специальной_оценки_условий_труда_в_2018_году',
        extension: 'pdf',
      }),
  },
  {
    title: 'Результаты проведения специальной оценки условий труда в 2020 году',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_WORKING_CONDITIONS_RESULT_2020,
        filename:
          'Результаты_проведения_специальной_оценки_условий_труда_в_2020_году',
        extension: 'pdf',
      }),
  },
];

export const WorkingConditionsScreen = () => {
  return (
    <ScreenLayout
      title={'Результаты проведения специальной оценки условий труда'}
    >
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
            Результаты проведения специальной оценки условий труда
          </StyledText>
          <View style={{ marginTop: SPACINGS.s, gap: SPACINGS.s }}>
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
