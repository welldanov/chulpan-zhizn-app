import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomFlatList } from '@/components/layout/scroll/CustomFlatList.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';

import { downloadFile } from '@/services/downloadFile.ts';

import { InfoStackParamList } from '@/navigation/types.tsx';

type InfoRoutesName = Exclude<
  keyof InfoStackParamList,
  'InfoScreen' | 'NewsStack'
>;

type FileItem = {
  title: string;
  url: string;
  filename: string;
  extension: string;
};

type YearItem = {
  title: string;
  files: FileItem[];
};

const years: YearItem[] = [
  {
    title: 'За 2024 год',
    files: [
      {
        title: 'Отчетность МСФО за 2024 год',
        url: FILES.REACT_APP_MSFO_2024,
        filename: 'АЗ_СК_ЧЖ_МСФО_2024',
        extension: 'zip',
      },
    ],
  },
  {
    title: 'За 2023 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2023 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2023,
        filename: 'Консолидированная_финансовая_отчетность_2023',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2023,
        filename: 'МСФО_Аудиторское_заключение_2023',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2023 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2023,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2023',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2022 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2022 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2022,
        filename: 'Консолидированная_финансовая_отчетность_2022',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2022,
        filename: 'МСФО_Аудиторское_заключение_2022',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2022 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2022,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2022',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2021 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2021 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2021,
        filename: 'Консолидированная_финансовая_отчетность_2021',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2021,
        filename: 'МСФО_Аудиторское_заключение_2021',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2021 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2021,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2021',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2020 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2020 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2020,
        filename: 'Консолидированная_финансовая_отчетность_2020',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2020,
        filename: 'МСФО_Аудиторское_заключение_2020',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2020 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2020,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2020',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2019 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2019 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2019,
        filename: 'Консолидированная_финансовая_отчетность_2019',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2019,
        filename: 'МСФО_Аудиторское_заключение_2019',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2019 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2019,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2019',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2018 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2018 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2018,
        filename: 'Консолидированная_финансовая_отчетность_2018',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2018,
        filename: 'МСФО_Аудиторское_заключение_2018',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2018 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2018,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2018',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение за 2018 год',
        url: FILES.REACT_APP_MSFO_AKTUAR_2018,
        filename: 'МСФО_Актуарное_заключение_2018',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2017 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2017 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2017,
        filename: 'Консолидированная_финансовая_отчетность_2017',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2017,
        filename: 'МСФО_Аудиторское_заключение_2017',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2017 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2017,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2017',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение за 2017 год',
        url: FILES.REACT_APP_MSFO_AKTUAR_2017,
        filename: 'МСФО_Актуарное_заключение_2017',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2016 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2016 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2016,
        filename: 'Консолидированная_финансовая_отчетность_2016',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2016,
        filename: 'МСФО_Аудиторское_заключение_2016',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2016 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2016,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2016',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение за 2016 год',
        url: FILES.REACT_APP_MSFO_AKTUAR_2016,
        filename: 'МСФО_Актуарное_заключение_2016',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2015 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2015 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2015,
        filename: 'Консолидированная_финансовая_отчетность_2015',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2015,
        filename: 'МСФО_Аудиторское_заключение_2015',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2015 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2015,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2015',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение за 2015 год',
        url: FILES.REACT_APP_MSFO_AKTUAR_2015,
        filename: 'МСФО_Актуарное_заключение_2015',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2014 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2014 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2014,
        filename: 'Консолидированная_финансовая_отчетность_2014',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2014,
        filename: 'МСФО_Аудиторское_заключение_2014',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2014 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2014,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2014',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение за 2014 год',
        url: FILES.REACT_APP_MSFO_AKTUAR_2014,
        filename: 'МСФО_Актуарное_заключение_2014',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2013 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2013 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2013,
        filename: 'Консолидированная_финансовая_отчетность_2013',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2013,
        filename: 'МСФО_Аудиторское_заключение_2013',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2013 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2013,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2013',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2012 год',
    files: [
      {
        title: 'Консолидированная финансовая отчетность за 2012 год',
        url: FILES.REACT_APP_CONSOLIDATED_FS_2012,
        filename: 'Консолидированная_финансовая_отчетность_2012',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_MSFO_AUDIT_REPORT_2012,
        filename: 'МСФО_Аудиторское_заключение_2012',
        extension: 'pdf',
      },
      {
        title:
          'Примечания к финансовой консолидированной отчетности за 2012 год',
        url: FILES.REACT_APP_NOTES_CONSOLIDATED_FS_2012,
        filename: 'МСФО_Примечания_к_финансовой_отчетности_2012',
        extension: 'pdf',
      },
    ],
  },
];

const msfos: {
  to: InfoRoutesName;
  title: string;
}[] = [
  {
    to: 'Msfo2024Screen',
    title: 'Отчетность по МСФО за 2024 год',
  },
  {
    to: 'Msfo2023Screen',
    title: 'Отчетность по МСФО за 2023 год',
  },
  {
    to: 'Msfo2022Screen',
    title: 'Отчетность по МСФО за 2022 год',
  },
  {
    to: 'Msfo2021Screen',
    title: 'Отчетность по МСФО за 2021 год',
  },
  {
    to: 'Msfo2020Screen',
    title: 'Отчетность по МСФО за 2020 год',
  },
  {
    to: 'Msfo2019Screen',
    title: 'Отчетность по МСФО за 2019 год',
  },
  {
    to: 'Msfo2018Screen',
    title: 'Отчетность по МСФО за 2018 год',
  },
  {
    to: 'Msfo2017Screen',
    title: 'Отчетность по МСФО за 2017 год',
  },
  {
    to: 'Msfo2016Screen',
    title: 'Отчетность по МСФО за 2016 год',
  },
  {
    to: 'Msfo2015Screen',
    title: 'Отчетность по МСФО за 2015 год',
  },
  {
    to: 'Msfo2014Screen',
    title: 'Отчетность по МСФО за 2014 год',
  },
  {
    to: 'Msfo2013Screen',
    title: 'Отчетность по МСФО за 2013 год',
  },
  {
    to: 'Msfo2012Screen',
    title: 'Отчетность по МСФО за 2012 год',
  },
];

const CHUNK_COUNT = 3;

export const MsfoScreen = () => {
  const [visibleCount, setVisibleCount] = useState(CHUNK_COUNT);

  const visibleYears = useMemo(
    () => years.slice(0, visibleCount),
    [visibleCount],
  );

  const loadMore = useCallback(() => {
    if (visibleCount < years.length) {
      setVisibleCount(prev => prev + CHUNK_COUNT);
    }
  }, [visibleCount]);

  const renderYear = ({ item }: { item: YearItem }) => (
    <PlainContainer spacing={'ml'}>
      <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
        {item.title}
      </StyledText>
      <View style={{ marginTop: SPACINGS.s, gap: SPACINGS.s }}>
        {item.files.map((file, fileIndex) => (
          <DownloadCard
            key={fileIndex}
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
  );

  return (
    <ScreenLayout title={'Отчетность по МСФО'}>
      <CustomFlatList
        data={visibleYears}
        keyExtractor={(_, index) => String(index)}
        renderItem={renderYear}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
      />
    </ScreenLayout>
  );
};
