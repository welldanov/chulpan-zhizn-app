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
    title: 'Правила в редакции Приказа №22 от 26.04.2019 г.',
    url: FILES.REACT_APP_GROUP_INSURANCE,
    filename: 'Коллективное_и_тарифы',
    extension: 'doc',
  },
];

export const GroupInsuranceScreen = () => {
  return (
    <ScreenLayout
      title={
        'Добровольное коллективное страхование от несчастных случаев ' +
        'работников за счет средств предприятий и организаций'
      }
    >
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Добровольное коллективное страхование от несчастных случаев
            работников за счет средств предприятий и организаций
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
