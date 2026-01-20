import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomFlatList } from '@/components/layout/scroll/CustomFlatList.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';
import { downloadFile } from '@/services/downloadFile.ts';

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
        title: 'Бухгалтерский баланс страховщика (форма № 1)',
        url: FILES.REACT_APP_BALANCE_SHEET_2024,
        filename: 'Бухгалтерский_баланс_страховщика_(форма_№_1)_2024',
        extension: 'pdf',
      },
      {
        title: 'Отчет о финансовых результатах страховщика (форма № 2)',
        url: FILES.REACT_APP_FINANCIAL_RESULTS_2024,
        filename: 'Отчет_о_финансовых_результатах_страховщика_(форма_№_2)_2024',
        extension: 'pdf',
      },
      {
        title:
          'Отчет об изменениях собственного капитала страховщика (форма № 3)',
        url: FILES.REACT_APP_CAPITAL_CHANGES_REPORT_2024,
        filename:
          'Отчет_об_изменениях_собственного_капитала_страховщика_(форма_№_3)_2024',
        extension: 'pdf',
      },
      {
        title: 'Отчет о потоках денежных средств страховщика (форма № 4)',
        url: FILES.REACT_APP_CASH_FLOW_REPORT_2024,
        filename:
          'Отчет_о_потоках_денежных_средств_страховщика_(форма_№_4)_2024',
        extension: 'pdf',
      },
      {
        title: 'Примечания к бухгалтерской (финансовой) отчетности',
        url: FILES.REACT_APP_FINANCIAL_REPORT_NOTES_2024,
        filename: 'Примечания_к_бухгалтерской_(финансовой)_отчетности_2024',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2024,
        filename: 'Аудиторское_заключение_2024',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение',
        url: FILES.REACT_APP_ACTUAR_REPORT_2024,
        filename: 'Актуарное_заключение_2024',
        extension: 'pdf',
      },
      {
        title: 'Отчет о результатах проверки актуарного заключения',
        url: FILES.REACT_APP_ACTUAR_CHECK_REPORT_2024,
        filename: 'Oтчет_проверке_АЗ_Чулпан-Жизнь_2024_2025-03-28-11-46-10-373',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2023 год',
    files: [
      {
        title: 'Бухгалтерский баланс страховщика (форма № 1)',
        url: FILES.REACT_APP_BALANCE_SHEET_2023,
        filename: 'Бухгалтерский_баланс_страховщика_(форма_№_1)_2023',
        extension: 'pdf',
      },
      {
        title: 'Отчет о финансовых результатах страховщика (форма № 2)',
        url: FILES.REACT_APP_FINANCIAL_RESULTS_2023,
        filename: 'Отчет_о_финансовых_результатах_страховщика_(форма_№_2)_2023',
        extension: 'pdf',
      },
      {
        title:
          'Отчет об изменениях собственного капитала страховщика (форма № 3)',
        url: FILES.REACT_APP_CAPITAL_CHANGES_REPORT_2023,
        filename:
          'Отчет_об_изменениях_собственного_капитала_страховщика_(форма_№_3)_2023',
        extension: 'pdf',
      },
      {
        title: 'Отчет о потоках денежных средств страховщика (форма № 4)',
        url: FILES.REACT_APP_CASH_FLOW_REPORT_2023,
        filename:
          'Отчет_о_потоках_денежных_средств_страховщика_(форма_№_4)_2023',
        extension: 'pdf',
      },
      {
        title: 'Примечания к бухгалтерской (финансовой) отчетности',
        url: FILES.REACT_APP_FINANCIAL_REPORT_NOTES_2023,
        filename: 'Примечания_к_бухгалтерской_(финансовой)_отчетности_2023',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2023,
        filename: 'Аудиторское_заключение_2023',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение',
        url: FILES.REACT_APP_ACTUAR_REPORT_2023,
        filename: 'Актуарное_заключение_2023',
        extension: 'pdf',
      },
      {
        title: 'Отчет о результатах проверки актуарного заключения',
        url: FILES.REACT_APP_ACTUAR_CHECK_REPORT_2023,
        filename: 'Oтчет_о_результатах_проверки_Актуарного_заключения_2023',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2022 год',
    files: [
      {
        title: 'Бухгалтерский баланс страховщика (форма № 1)',
        url: FILES.REACT_APP_BALANCE_SHEET_2022,
        filename: 'Бухгалтерский_баланс_страховщика_(форма_№_1)_2022',
        extension: 'pdf',
      },
      {
        title: 'Отчет о финансовых результатах страховщика (форма № 2)',
        url: FILES.REACT_APP_FINANCIAL_RESULTS_2022,
        filename: 'Отчет_о_финансовых_результатах_страховщика_(форма_№_2)_2022',
        extension: 'pdf',
      },
      {
        title:
          'Отчет об изменениях собственного капитала страховщика (форма № 3)',
        url: FILES.REACT_APP_CAPITAL_CHANGES_REPORT_2022,
        filename:
          'Отчет_об_изменениях_собственного_капитала_страховщика_(форма_№_3)_2022',
        extension: 'pdf',
      },
      {
        title: 'Отчет о потоках денежных средств страховщика (форма № 4)',
        url: FILES.REACT_APP_CASH_FLOW_REPORT_2022,
        filename:
          'Отчет_о_потоках_денежных_средств_страховщика_(форма_№_4)_2022',
        extension: 'pdf',
      },
      {
        title: 'Примечания к бухгалтерской (финансовой) отчетности',
        url: FILES.REACT_APP_FINANCIAL_REPORT_NOTES_2022,
        filename: 'Примечания_к_бухгалтерской_(финансовой)_отчетности_2022',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2022,
        filename: 'Аудиторское_заключение_2022',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение',
        url: FILES.REACT_APP_ACTUAR_REPORT_2022,
        filename: 'Актуарное_заключение_2022',
        extension: 'pdf',
      },
      {
        title: 'Отчет о результатах проверки актуарного заключения',
        url: FILES.REACT_APP_ACTUAR_CHECK_REPORT_2022,
        filename: 'Oтчет_о_проверке_АЗ_Чулпан_Жизнь_подпись_2022',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2021 год',
    files: [
      {
        title: 'Бухгалтерский баланс страховщика (форма № 1)',
        url: FILES.REACT_APP_BALANCE_SHEET_2021,
        filename: 'Бухгалтерский_баланс_страховой_организации_2021',
        extension: 'pdf',
      },
      {
        title: 'Отчет о финансовых результатах страховщика (форма № 2)',
        url: FILES.REACT_APP_FINANCIAL_RESULTS_2021,
        filename: 'Отчет_о_финансовых_результатах_страховой_организации_2021',
        extension: 'pdf',
      },
      {
        title:
          'Отчет об изменениях собственного капитала страховщика (форма № 3)',
        url: FILES.REACT_APP_CAPITAL_CHANGES_REPORT_2021,
        filename:
          'Отчет_об_изменениях_собственного_капитала_страховой_организации_2021',
        extension: 'pdf',
      },
      {
        title: 'Отчет о потоках денежных средств страховщика (форма № 4)',
        url: FILES.REACT_APP_CASH_FLOW_REPORT_2021,
        filename: 'Отчет_о_потоках_денежных_средств_страховой_организации_2021',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2021,
        filename: 'Аудиторское_заключение_2021',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение',
        url: FILES.REACT_APP_ACTUAR_REPORT_2021,
        filename: 'Актуарное_заключение_2021',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2019 год',
    files: [
      {
        title: 'Бухгалтерский баланс страховщика (форма № 1)',
        url: FILES.REACT_APP_BALANCE_SHEET_2019,
        filename: 'Бухгалтерский_баланс_(форма_№_1)_2019',
        extension: 'pdf',
      },
      {
        title: 'Отчет о финансовых результатах страховщика (форма № 2)',
        url: FILES.REACT_APP_FINANCIAL_RESULTS_2019,
        filename: 'Отчет_о_финансовых_результатах_(форма_№_2)_2019',
        extension: 'pdf',
      },
      {
        title:
          'Отчет об изменениях собственного капитала страховщика (форма № 3)',
        url: FILES.REACT_APP_CAPITAL_CHANGES_REPORT_2019,
        filename: 'Отчет_об_изменениях_собственного_капитала_(форма_№_3)_2019',
        extension: 'pdf',
      },
      {
        title: 'Отчет о потоках денежных средств страховщика (форма № 4)',
        url: FILES.REACT_APP_CASH_FLOW_REPORT_2019,
        filename: 'Отчет_о_потоках_денежных_средств_(форма_№_4)_2019',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2019,
        filename: 'Аудиторское_заключение_2019',
        extension: 'pdf',
      },
      {
        title: 'Актуарное заключение',
        url: FILES.REACT_APP_ACTUAR_REPORT_2019,
        filename: 'Актуарное_заключение_2019',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2018 год',
    files: [
      {
        title: 'Бухгалтерский баланс страховщика (форма № 1)',
        url: FILES.REACT_APP_BALANCE_SHEET_2018,
        filename: 'Бухгалтерский_баланс_страховщика_2018',
        extension: 'pdf',
      },
      {
        title: 'Отчет о финансовых результатах страховщика (форма № 2)',
        url: FILES.REACT_APP_FINANCIAL_RESULTS_2018,
        filename: 'Отчет_о_финансовых_результатах_страховщика_2018',
        extension: 'pdf',
      },
      {
        title:
          'Отчет об изменениях собственного капитала страховщика (форма № 3)',
        url: FILES.REACT_APP_CAPITAL_CHANGES_REPORT_2018,
        filename: 'Отчет_об_изменениях_собственного_капитала_2018',
        extension: 'pdf',
      },
      {
        title: 'Отчет о потоках денежных средств страховщика (форма № 4)',
        url: FILES.REACT_APP_CASH_FLOW_REPORT_2018,
        filename: 'Отчет_о_потоках_денежных_средств_2018',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2018,
        filename: 'Аудиторское_заключение_2018',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2017 год',
    files: [
      {
        title: 'Бухгалтерский баланс страховщика (форма № 1)',
        url: FILES.REACT_APP_BALANCE_SHEET_2017,
        filename: 'Бухгалтерский_баланс_страховщика_(форма_№_1)_2017',
        extension: 'pdf',
      },
      {
        title: 'Отчет о финансовых результатах страховщика (форма № 2)',
        url: FILES.REACT_APP_FINANCIAL_RESULTS_2017,
        filename: 'Отчет_о_финансовых_результатах_страховщика_(форма_№_2)_2017',
        extension: 'pdf',
      },
      {
        title:
          'Отчет об изменениях собственного капитала страховщика (форма № 3)',
        url: FILES.REACT_APP_CAPITAL_CHANGES_REPORT_2017,
        filename:
          'Отчет_об_изменениях_собственного_капитала_страховщика_(форма_№_3)_2017',
        extension: 'pdf',
      },
      {
        title: 'Отчет о потоках денежных средств страховщика (форма № 4)',
        url: FILES.REACT_APP_CASH_FLOW_REPORT_2017,
        filename:
          'Отчет_о_потоках_денежных_средств_страховщика_(форма_№_4)_2017',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2017,
        filename: 'Аудиторское_заключение_2017',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2016 год',
    files: [
      {
        title:
          'Бухгалтерский баланс страховщика (форма №1), ' +
          'Отчет о финансовых результатах страховщика (форма №2), ' +
          'Отчет об изменении капитала страховщика (форма №3), ' +
          'Отчет о движении денежных средств страховщика (форма №4)',
        url: FILES.REACT_APP_COMBINED_FILE_2016,
        filename: 'CombinedFile_2016',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2016,
        filename: 'Auditorskoe_2016',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2015 год',
    files: [
      {
        title:
          'Бухгалтерский баланс страховщика (форма №1), ' +
          'Отчет о финансовых результатах страховщика (форма №2), ' +
          'Отчет об изменении капитала страховщика (форма №3), ' +
          'Отчет о движении денежных средств страховщика (форма №4)',
        url: FILES.REACT_APP_COMBINED_FILE_2015,
        filename: 'CombinedFile_2015',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2015,
        filename: 'Auditorskoe_2015',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2014 год',
    files: [
      {
        title:
          'Бухгалтерский баланс страховщика (форма №1), ' +
          'Отчет о финансовых результатах страховщика (форма №2), ' +
          'Отчет об изменении капитала страховщика (форма №3), ' +
          'Отчет о движении денежных средств страховщика (форма №4)',
        url: FILES.REACT_APP_COMBINED_FILE_2014,
        filename: 'CombinedFile_2014',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2014,
        filename: 'Auditorskoe_2014',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2013 год',
    files: [
      {
        title:
          'Бухгалтерский баланс страховщика (форма №1), ' +
          'Отчет о финансовых результатах страховщика (форма №2), ' +
          'Отчет об изменении капитала страховщика (форма №3), ' +
          'Отчет о движении денежных средств страховщика (форма №4)',
        url: FILES.REACT_APP_COMBINED_FILE_2013,
        filename: 'CombinedFile_2013',
        extension: 'pdf',
      },
      {
        title: 'Аудиторское заключение',
        url: FILES.REACT_APP_AUDIT_REPORT_2013,
        filename: 'Auditorskoe_2013',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2012 год',
    files: [
      {
        title: 'Бухгалтерский баланс, отчет о прибылях и убытках за 2012 год',
        url: FILES.REACT_APP_COMBINED_FILE_2012,
        filename: 'CombinedFile_2012',
        extension: 'doc',
      },
      {
        title: 'Аудиторское заключение за 2012 год',
        url: FILES.REACT_APP_AUDIT_REPORT_2012,
        filename: 'Auditorskoe_2012',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2011 год',
    files: [
      {
        title: 'Бухгалтерский баланс, отчет о прибылях и убытках за 2011 год',
        url: FILES.REACT_APP_COMBINED_FILE_2011,
        filename: 'CombinedFile_2011',
        extension: 'doc',
      },
      {
        title: 'Аудиторского заключение за 2011 год',
        url: FILES.REACT_APP_AUDIT_REPORT_2011,
        filename: 'Auditorskoe_2011',
        extension: 'pdf',
      },
    ],
  },
  {
    title: 'За 2010 год',
    files: [
      {
        title: 'Бухгалтерский баланс, отчет о прибылях и убытках за 2010 год',
        url: FILES.REACT_APP_COMBINED_FILE_2010,
        filename: 'CombinedFile_2010',
        extension: 'doc',
      },
      {
        title: 'Аудиторского заключение за 2010 год',
        url: FILES.REACT_APP_AUDIT_REPORT_2010,
        filename: 'Auditorskoe_2010',
        extension: 'pdf',
      },
    ],
  },
];

const CHUNK_COUNT = 2;

export const FinancialStatementsScreen = () => {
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
    <ScreenLayout title={'Годовая бухгалтерская отчетность'}>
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
