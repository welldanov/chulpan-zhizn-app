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

const files: { title: string; onPress: () => {} }[] = [
  {
    title:
      'Базовый стандарт защиты прав и интересов физических и юридических ' +
      'лиц - получателей финансовых услуг, оказываемых членами саморегулируемых ' +
      'организаций, объединяющих страховые организации и иностранные страховые организации',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_BASIC_STANDARD_OF_ENTITIES,
        filename: 'Базовый_стандарт_ФЛ_и_ЮЛ_ПФУ',
        extension: 'pdf',
      }),
  },
  {
    title:
      'Внутренний стандарт по взаимодействию с получателями финансовых ' +
      'услуг, оказываемых страховыми организациями по договорам страхования ' +
      'жизни и договорам страхования от несчастных случаев и болезней',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_INTERNAL_BASIC_STANDARD,
        filename: 'Внутренний_Базовый_стандарт',
        extension: 'pdf',
      }),
  },
  {
    title:
      'Базовый стандарт совершения страховыми организациями и иностранными' +
      ' страховыми организациями операций на финансовом рынке',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_BASIC_STANDARD_OF_STOCK_MARKET_OPERATIONS,
        filename: 'Базовый_стандарт_операций_на_фондовом_рынке',
        extension: 'pdf',
      }),
  },
];

export const BasicStandardsScreen = () => {
  return (
    <ScreenLayout title={'Базовые стандарты ВСС'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
            Базовые стандарты ВСС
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
