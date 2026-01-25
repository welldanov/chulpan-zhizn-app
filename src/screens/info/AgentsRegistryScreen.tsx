import React, { useEffect, useState } from 'react';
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
import { SearchService } from '@/enteties/search/search.service.ts';

const files: { title: string; onPress: () => {} }[] = [
  {
    title: 'Скачать в формате Excel',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_REESTR_AGENTOV,
        filename: 'Reestr_agentov_16_01_2026',
        extension: 'xls',
      }),
  },
];

export const AgentsRegistryScreen = () => {
  const [titleDate, setTitleDate] = useState<string>();

  useEffect(() => {
    (async () => {
      try {
        const allSearchData = await SearchService.getAllSearchData();
        const match = allSearchData.data['/agents-registry'].match(
          /\b\d{2}\.\d{2}\.\d{4}\b/,
        );
        const date = match ? `${match[0]} г.` : 'неизвестную дату';
        setTitleDate(date);
      } catch {
        setTitleDate('неизвестную дату');
      }
    })();
  }, []);

  return (
    <ScreenLayout title={'Реестр страховых агентов'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
            Реестр страховых агентов ООО СК "Чулпан-Жизнь"
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.xs }}>
            Реестр агентов на {titleDate}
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
