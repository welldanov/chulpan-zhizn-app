import React from 'react';
import { Text, View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

import { downloadFile } from '@/services/downloadFile.ts';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';

const files: {
  title: string;
  url: string;
  filename: string;
  extension: string;
}[] = [
  {
    title: 'СЖ № 4001 от 17.04.2015 г.',
    url: FILES.REACT_APP_SZ_4001_2015,
    filename: 'СЖ_4001_2015',
    extension: 'pdf',
  },
  {
    title: 'СЛ № 4001 от 17.04.2015 г.',
    url: FILES.REACT_APP_SL_4001_2015,
    filename: 'СЛ_4001_2015',
    extension: 'pdf',
  },
];

export const PortfolioTransferCompletionScreen = () => {
  return (
    <ScreenLayout title={'20.12.2017'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Сообщение о завершении передачи страхового портфеля
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            20.12.2017
          </StyledText>
          <View style={{ marginTop: SPACINGS.m, gap: SPACINGS.s }}>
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
            г. Альметьевск, 20 июня 2017 года
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Общество с ограниченной ответственностью Страховая компания
            «Чулпан-Жизнь» (сокращённое наименование – ООО СК «Чулпан-Жизнь»,
            ОГРН 1061644063690; ИНН 1644039560) сообщает, что 20 июня 2017 года,
            после подписания актов приёма-передачи страхового портфеля (от «07»
            июня 2017 года акт по договорам страхования жизни и от «20» июня
            2017 года акт по договорам страхования иным, чем страхование жизни
            (иных договоров добровольного личного страхования), процедура
            передачи страхового портфеля завершена.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            ООО «СК «АСКО-Жизнь» осуществило передачу страхового портфеля по
            добровольному страхованию жизни и страхованию иному, чем страхование
            жизни (иных договоров добровольного личного страхования), который
            состоит из обязательств по договорам страхования, соответствующих
            сформированным страховым резервам, и активов, принимаемых для
            покрытия сформированных страховых резервов (математический резерв,
            резерв незаработанной премии, резерв произошедших, но незаявленных
            убытков), включая обязательства по договорам страхования,
            действующим на дату передачи, вместе с правами требования уплаты
            страховых премий (страховых взносов). Передача была осуществлена на
            основании договора о передаче страхового портфеля б/н от 02 мая 2017
            года, а также актов приёма-передачи страхового портфеля от 07 июня
            2017 года и 20 июня 2017 года, подписанных между ООО «СК
            «АСКО-Жизнь» и ООО СК «Чулпан-Жизнь».
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Страховая организация, принявшая страховой портфель:
            {'\n'}- Полное наименование: Общество с ограниченной
            ответственностью Страховая компания «Чулпан-Жизнь»;
            {'\n'}- Сокращенное наименование: ООО СК «Чулпан-Жизнь»;
            {'\n'}- Адрес местонахождения: 423450, Республика Татарстан г.
            Альметьевск, ул. Советская, д.178;
            {'\n'}- ОГРН: 1061644063690;
            {'\n'}- ИНН: 1644039560;
            {'\n'}- Официальный сайт в информационно-телекоммуникационной сети
            Интернет»: http://www.chulpan.ru.
            {'\n'}
            Основной деятельностью страховой организации, принявшей страховой
            портфель, является страховая деятельность. Финансовое положение ООО
            СК «Чулпан-Жизнь» удовлетворяет требованиям финансовой устойчивости
            и платежеспособности с учетом вновь принятых обязательств. ООО СК
            «Чулпан-Жизнь» имеет лицензию:{' '}
            <Text style={{ textDecorationLine: 'underline' }}>
              СЖ № 4001 от 17.04.2015 г.
            </Text>
            {' и '}
            <Text style={{ textDecorationLine: 'underline' }}>
              СЛ № 4001 от 17.04.2015 г.
            </Text>{' '}
            на осуществление видов страхования, по которым принят страховой
            портфель.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Со дня подписания акта приёма-передачи страхового портфеля все права
            и обязанности по договорам добровольного страхования жизни и
            страхованию иному, чем страхование жизни (иных договоров
            добровольного личного страхования) перешли к страховой организации,
            принявшей страховой портфель, – ООО СК «Чулпан-Жизнь».
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Датой начала исполнения ООО СК «Чулпан-Жизнь» обязательств по
            принятым договорам страхования, включённым в переданный страховой
            портфель, является 20 июня 2017 года.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            По всем вопросам просим обращаться по адресу: 423450, Республика
            Татарстан г. Альметьевск, ул. Советская, д.178.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Телефон: 8(8553) 37-55-10.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
