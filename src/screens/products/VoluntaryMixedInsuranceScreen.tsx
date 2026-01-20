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
    title: 'Правила в редакции Приказа №66 от 25.12.2020 г.',
    url: FILES.REACT_APP_VOLUNTARY_MIXED_INSURANCE_RULES_25_12_2020,
    filename: 'Правила_страхования_ДССЖГиД_25_12_2020',
    extension: 'doc',
  },
  {
    title: 'Приложение №1 - Декларация о состоянии здоровья',
    url: FILES.REACT_APP_A1_DECLARATION_OF_HEALTH_STATUS,
    filename: 'Приложение_№1_Декларация_о_состоянии_здоровья',
    extension: 'docx',
  },
  {
    title: 'Приложение №2 - Таблица выкупных сумм',
    url: FILES.REACT_APP_A2_TABLE_OF_SURRENDER_VALUES,
    filename: 'Приложение_№2_Таблица_выкупных_сумм',
    extension: 'docx',
  },
  {
    title: 'Приложение №5 - Программа НСЖ Семейный капитал',
    url: FILES.REACT_APP_A5_FAMILY_CAPITAL_PROGRAM,
    filename: 'Приложение_№5_Программа_НСЖ_Семейный_капитал',
    extension: 'docx',
  },
];

export const VoluntaryMixedInsuranceScreen = () => {
  return (
    <ScreenLayout
      title={'Добровольное смешанное страхование жизни граждан и детей'}
    >
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Добровольное смешанное страхование жизни граждан и детей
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
