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
    title: 'Стратегия Чулпан-Жизнь',
    url: FILES.REACT_APP_STRATEGY,
    filename: 'chulpan_zhizn_strategy',
    extension: 'xlsx',
  },
];

export const InsuranceProtectionScreen = () => {
  return (
    <ScreenLayout title={'24.10.2019'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Как повысить страховую защиту?
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            24.10.2019
          </StyledText>
          <View style={{ marginTop: SPACINGS.m }}>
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
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Смешанное страхование жизни граждан и детей является необязательным
            видом страхования. Зачастую Страхователи, заключая договор
            страхования, преследуют цель накопить денежные средства к
            определённой дате. Несомненно, это правильное решение клиента, но
            при этом остаётся недооценённым такая опция, как страхование риска
            «Несчастный случай». Почему так происходит?
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Страхователь при выборе стратегии страхования выбирает краткосрочные
            продукты. При этом, как правило, клиент ориентируется на величину
            страхового взноса, возможного к уплате. Но выбранный взнос влияет на
            страховую сумму. При чём тут страховая сумма? А именно от неё
            рассчитывается выплаты в случае наступления страхового события
            «Несчастный случай».
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            В момент заключения договора Страхователь думает, что несчастный
            случай с ним не случится. Но ведь именно для этого мы и страхуемся!
            Конечно, есть другие страховые риски: «Дожитие до окончания срока
            действия договора», «Смерть». Но именно наличие в страховом пакете
            оплаченного риска «Несчастный случай» позволяет получить
            материальную помощь, когда выплаты нам наиболее нужны, а суммы по
            больничному листу недостаточны. Как сделать, что бы страховые
            выплаты были максимальны?
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Мы предлагаем следующую стратегию: Заключить 2 договора страхования
            – краткосрочный, на 1 год и долгосрочный договор накопительного
            страхования на большую сумму. Данный подход позволяет получить
            накопление через 1 год, к которому Страхователь привык, а
            долгосрочный договор будет являться страховым инструментом на случай
            Несчастного случая. При этом более высокая страховая сумма позволит
            получить максимально большую выплату по Несчастному случаю. Кроме
            этого по договорам долгосрочного страхования есть возможность
            получить социальный налоговый вычет по НДФЛ, в размере 13%. Вариант
            представлен в таблице.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Как мы видим из таблицы, предлагаемая стратегия повышает страховую
            защиту по риску «Несчастный случай» в 3,6 раз! Данная стратегия
            будет интересна Страхователю как для себя, так и для близких людей.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Если хотите узнать подробнее, спросите об этом страховых агентов ООО
            СК «Чулпан-Жизнь».
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
