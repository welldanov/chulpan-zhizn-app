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

type RuleItem = {
  title: string;
  files: FileItem[];
};

const rules: RuleItem[] = [
  {
    title: 'Добровольное смешанное страхование жизни граждан и детей',
    files: [
      {
        title:
          'Правила в редакции от 01.02.2007 г. Действовали до 13.05.2016 г.',
        url: FILES.REACT_APP_MIXED_INSURANCE_01_02_2007,
        filename: 'Smeshannoe_01_02_2007',
        extension: 'doc',
      },
      {
        title:
          'Правила и тарифы в редакции от 13.05.2016 г. Действовали до 25.12.2017',
        url: FILES.REACT_APP_MIXED_INSURANCE_13_05_2016,
        filename: 'Smeshannoe_13_05_2016',
        extension: 'doc',
      },
      {
        title:
          'Правила и тарифы в редакции от 25.12.2017 г. Действовали до 26.04.2019',
        url: FILES.REACT_APP_MIXED_INSURANCE_25_12_2017,
        filename: 'Smeshannoe_25_12_2017',
        extension: 'doc',
      },
      {
        title:
          'Правила и тарифы в редакции от 26.04.2019 г. Действовали до 11.01.2021',
        url: FILES.REACT_APP_MIXED_INSURANCE_26_04_2019,
        filename: 'Smeshannoe_26_04_2019',
        extension: 'doc',
      },
    ],
  },
  {
    title: 'Добровольное страхование от несчастных случаев граждан и детей',
    files: [
      {
        title:
          'Правила и тарифы в редакции от 01.02.2007 г. Действовали до 23.05.2016 г.',
        url: FILES.REACT_APP_ACCIDENTS_TARIFFS_RULES_01_02_2007,
        filename: 'Neschastn_01_02_2007',
        extension: 'doc',
      },
      {
        title:
          'Правила и тарифы в редакции от 23.05.2016 г. Действовали до 25.12.2017 г.',
        url: FILES.REACT_APP_ACCIDENTS_TARIFFS_RULES_23_05_2016,
        filename: 'Neschastn_23_05_2016',
        extension: 'docx',
      },
      {
        title:
          'Правила и тарифы в редакции от 25.12.2017 г. Действовали до 26.04.2019 г.',
        url: FILES.REACT_APP_ACCIDENTS_TARIFFS_RULES_25_12_2017,
        filename: 'Neschastn_25_12_2017',
        extension: 'docx',
      },
    ],
  },
  {
    title: 'Добровольное страхование от несчастных случаев и болезней',
    files: [
      {
        title:
          'Правила и тарифы в редакции от 13.05.2016 г. Действовали до 25.12.2017 г.',
        url: FILES.REACT_APP_ACCIDENTS_ILLNESSES_TARIFFS_RULES_13_05_2016,
        filename: 'Neschastn_bolezn_13_05_2016',
        extension: 'docx',
      },
      {
        title:
          'Правила и тарифы в редакции от 25.12.2017 г. Действовали до 26.04.2019 г.',
        url: FILES.REACT_APP_ACCIDENTS_ILLNESSES_TARIFFS_RULES_25_12_2017,
        filename: 'Neschastn_bolezn_25_12_2017',
        extension: 'docx',
      },
    ],
  },
  {
    title:
      'Добровольное коллективное страхование от несчастных случаев ' +
      'работников за счет средств предприятий и организаций',
    files: [
      {
        title:
          'Правила и тарифы в редакции от 13.05.2016 г. Действовали до 26.04.2019 г.',
        url: FILES.REACT_APP_GROUP_INSURANCE_TARIFFS_RULES_13_05_2016,
        filename: 'Group_insurance_13_05_2016',
        extension: 'doc',
      },
    ],
  },
  {
    title: 'Пенсионное страхование',
    files: [
      {
        title:
          'Правила и тарифы в редакции от 25.12.2013 г. Действовали до 13.05.2016 г.',
        url: FILES.REACT_APP_PENSION_TARIFFS_RULES_25_12_2013,
        filename: 'Pensiy_tarify_pravila_25_12_2013',
        extension: 'doc',
      },
      {
        title:
          'Правила и тарифы в редакции от 13.05.2016 г. Действовали до 25.12.2017 г.',
        url: FILES.REACT_APP_PENSION_TARIFFS_RULES_13_05_2016,
        filename: 'Pensiy_tarify_pravila_13_05_2016',
        extension: 'doc',
      },
      {
        title:
          'Правила и тарифы в редакции от 25.12.2017 г. Действовали до 29.12.2018 г.',
        url: FILES.REACT_APP_PENSION_TARIFFS_RULES_25_12_2017,
        filename: 'Pensiy_tarify_pravila_25_12_2017',
        extension: 'doc',
      },
      {
        title:
          'Правила и тарифы в редакции от 29.12.2018 г. Действовали до 26.04.2019 г.',
        url: FILES.REACT_APP_PENSION_TARIFFS_RULES_29_12_2018,
        filename: 'Pensiy_tarify_pravila_29_12_2018',
        extension: 'doc',
      },
    ],
  },
  {
    title: 'Смешанное страхование жизни',
    files: [
      {
        title:
          'Правила в редакции от 12.11.2012 г. Действовали до 13.05.2016 г.',
        url: FILES.REACT_APP_SSZ_12_11_2012,
        filename: 'SSZ_12_11_2012',
        extension: 'doc',
      },
      {
        title:
          'Тарифы в редакции от 12.11.2012 г. Действовали до 13.05.2016 г.',
        url: FILES.REACT_APP_SSZ_TARIFFS_12_11_2012,
        filename: 'Tarify_SSZ_12_11_2012',
        extension: 'docx',
      },
      {
        title:
          'Правила в редакции от 13.05.2016 г. Действовали до 02.03.2017 г.',
        url: FILES.REACT_APP_SSZ_13_05_2016,
        filename: 'SSZ_13_05_2016',
        extension: 'doc',
      },
      {
        title:
          'Тарифы в редакции от 13.05.2016 г. Действовали до 02.03.2017 г.',
        url: FILES.REACT_APP_SSZ_TARIFFS_13_05_2016,
        filename: 'Tarify_SSZ_13_05_2016',
        extension: 'docx',
      },
      {
        title:
          'Правила в редакции от 02.03.2017 г. Действовали до 25.12.2017 г.',
        url: FILES.REACT_APP_SSZ_02_03_2017,
        filename: 'SSZ_02_03_2017',
        extension: 'doc',
      },
      {
        title:
          'Тарифы в редакции от 02.03.2017 г. Действовали до 25.12.2017 г.',
        url: FILES.REACT_APP_SSZ_TARIFFS_02_03_2017,
        filename: 'Tarify_SSZ_02_03_2017',
        extension: 'docx',
      },
      {
        title:
          'Правила в редакции от 25.12.2017 г. Действовали до 26.04.2019 г.',
        url: FILES.REACT_APP_SSZ_25_12_2017,
        filename: 'SSZ_25_12_2017',
        extension: 'doc',
      },
      {
        title:
          'Тарифы в редакции от 25.12.2017 г. Действовали до 26.04.2019 г.',
        url: FILES.REACT_APP_SSZ_TARIFFS_25_12_2017,
        filename: 'Tarify_SSZ_25_12_2017',
        extension: 'docx',
      },
    ],
  },
  {
    title: 'Положение о формировании страховых резервов по страхованию жизни',
    files: [
      {
        title:
          'Положение в редакции от 27.06.2017 г. Действовали до 29.12.2018 г.',
        url: FILES.REACT_APP_RESERVE_POSITION_JIZN_27_06_2017,
        filename: 'Polojenie_po_rezervam_jizn_ot_27_06_2017',
        extension: 'docx',
      },
      {
        title:
          'Положение в редакции от 29.12.2018 г. Действовали до 29.04.2019 г.',
        url: FILES.REACT_APP_RESERVE_POSITION_JIZN_29_12_2018,
        filename: 'Polojenie_po_rezervam_jizn_ot_29_12_2018',
        extension: 'docx',
      },
      {
        title:
          'Положение в редакции от 29.04.2019 г. Действовали до 23.03.2022 г.',
        url: FILES.REACT_APP_RESERVE_POSITION_JIZN_29_04_2019,
        filename: 'Polojenie_po_rezervam_jizn_ot_29_04_2019',
        extension: 'docx',
      },
      {
        title:
          'Положение в редакции от 24.03.2022 г. Действовало до 31.12.2022 г.',
        url: FILES.REACT_APP_RESERVE_POSITION_JIZN_24_03_2022,
        filename: 'Polojenie_po_rezervam_jizn_ot_24_03_2022',
        extension: 'docx',
      },
      {
        title:
          'Положение в редакции от 30.12.2022 г. Действовало до 22.01.2024 г.',
        url: FILES.REACT_APP_RESERVE_POSITION_30_12_2022,
        filename: 'Polojenie_po_rezervam_ot_30_12_2022',
        extension: 'pdf',
      },
    ],
  },
];

const CHUNK_COUNT = 2;

export const InactiveRulesReservePositionsScreen = () => {
  const [visibleCount, setVisibleCount] = useState(CHUNK_COUNT);

  const visibleRules = useMemo(
    () => rules.slice(0, visibleCount),
    [visibleCount],
  );

  const loadMore = useCallback(() => {
    if (visibleCount < rules.length) {
      setVisibleCount(prev => prev + CHUNK_COUNT);
    }
  }, [visibleCount]);

  const renderRule = ({ item }: { item: RuleItem }) => (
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
    <ScreenLayout
      title={'Недействующие правила страхования и положения о резервах'}
    >
      <CustomFlatList
        data={visibleRules}
        keyExtractor={(_, index) => String(index)}
        renderItem={renderRule}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
      />
    </ScreenLayout>
  );
};
