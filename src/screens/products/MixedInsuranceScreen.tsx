import React from 'react';
import { View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';
import { downloadFile } from '@/services/downloadFile.ts';

const files: {
  title: string;
  url: string;
  filename: string;
  extension: string;
}[] = [
  {
    title: 'Правила в редакции Приказа №18 от «26» апреля 2019 г.',
    url: FILES.REACT_APP_MIXED_INSURANCE_RULES,
    filename: 'ПРАВИЛА_СМЕШАННОГО_СТРАХОВАНИЯ_ЖИЗНИ',
    extension: 'doc',
  },
  {
    title: 'Тарифы в редакции Приказа №18 от «26» апреля 2019 г.',
    url: FILES.REACT_APP_A10_MIXED_INSURANCE,
    filename: 'Приложение_№10_Смешанное_страхование_жизни',
    extension: 'docx',
  },
];

export const MixedInsuranceScreen = () => {
  return (
    <ScreenLayout title={'Смешанное страхование жизни'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Смешанное страхование жизни
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.xs }}>
            Ознакомьтесь с правилами и тарифами страхового продукта
          </StyledText>
          <View style={{ marginTop: SPACINGS.s, gap: SPACINGS.s }}>
            {files.map(file => (
              <DownloadCard
                key={file.url}
                title={file.title}
                onPress={() =>
                  downloadFile({
                    url: file.url,
                    filename: file.filename,
                    extension: file.extension,
                  })
                }
              />
            ))}
          </View>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
