import React from 'react';
import { Text, View } from 'react-native';

import { FILES } from '@/constants/files.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

import { downloadFile } from '@/services/downloadFile.ts';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';

const licenses: { title: string; onPress: () => void }[] = [
  {
    title: 'СЛ № 4001 от 26.11.2019 г.',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_SL_4001_2019,
        filename: 'СЛ_4001_2019',
        extension: 'pdf',
      }),
  },
  {
    title: 'СЖ № 4001 от 26.11.2019 г.',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_SZ_4001_2019,
        filename: 'СЖ_4001_2019',
        extension: 'pdf',
      }),
  },
];

const docs: { title: string; onPress: () => void }[] = [
  {
    title: 'Сведения об основном государственном регистрационном номере',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_REGISTRATION_NUMBER,
        filename: 'RegistrationNumber',
        extension: 'pdf',
      }),
  },
  {
    title: 'Идентификационный номер налогоплательщика',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_INN,
        filename: 'Inn',
        extension: 'pdf',
      }),
  },
];

export const LicensesScreen = () => {
  return (
    <ScreenLayout title={'Лицензии'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText>
            Полное наименование организации – Общество с ограниченной
            ответственностью Страховая компания "Чулпан-Жизнь" ( сокращенное
            наименование ООО СК "Чулпан-Жизнь")
          </StyledText>
          <StyledText style={{ marginTop: SPACINGS.s }}>
            В соответствии с лицензиями Центрального Банка Российской Федерации{' '}
            <Text style={{ textDecorationLine: 'underline' }}>
              СЛ № 4001 от 26.11.2019 г.
            </Text>{' '}
            и{' '}
            <Text style={{ textDecorationLine: 'underline' }}>
              СЖ № 4001 от 26.11.2019 г.
            </Text>{' '}
            регистрационный № 4001, ООО СК "Чулпан-Жизнь" имеет право на
            осуществление 3 видов страхования:
            {'\n'}• Страхование жизни на случай смерти, дожития до определенного
            возраста или срока либо наступления иного события;
            {'\n'}• Страхование от несчастного случая и болезней;
            {'\n'}• Пенсионное страхование
          </StyledText>
          <View style={{ marginTop: SPACINGS.s, gap: SPACINGS.s }}>
            {licenses.map((license, index) => (
              <DownloadCard
                key={index}
                title={license.title}
                onPress={license.onPress}
              />
            ))}
          </View>
        </PlainContainer>
        <PlainContainer spacing={'ml'} style={{ marginTop: SPACINGS.m }}>
          <StyledText>
            Сведения о правоустанавливающих документах:
            {'\n'}• сведения об основном государственном регистрационном номере
            {'\n'}• идентификационный номер налогоплательщика
            {'\n'}• регистрационный номер в едином государственном реестре
            субъектов страхового дела - 4001
          </StyledText>
          <View style={{ marginTop: SPACINGS.s, gap: SPACINGS.s }}>
            {docs.map((doc, index) => (
              <DownloadCard
                key={index}
                title={doc.title}
                onPress={doc.onPress}
              />
            ))}
          </View>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
