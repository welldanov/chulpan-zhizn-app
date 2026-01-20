import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Linking, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { DownloadCard } from '@/components/card/DownloadCard.tsx';
import { LinkCard } from '@/components/card/LinkCard.tsx';
import { HomeScreenNavigation } from '@/navigation/types.tsx';

import { downloadFile } from '@/services/downloadFile.ts';

export const AboutCompanyScreen = () => {
  const navigation = useNavigation<HomeScreenNavigation>();

  const links: { title: string; onPress: () => void }[] = [
    {
      title: 'Устав',
      onPress: () =>
        downloadFile({
          url: FILES.REACT_APP_USTAV_2024,
          filename: 'Ustav_2024',
          extension: 'pdf',
        }),
    },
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
    {
      title:
        'Список акционеров (участников) организации и лиц, под контролем либо ' +
        'значительным влиянием которых находится организация',
      onPress: () =>
        downloadFile({
          url: FILES.REACT_APP_SHAREHOLDERS_2024,
          filename: 'Shareholders_2024',
          extension: 'pdf',
        }),
    },
    {
      title:
        'Схема взаимосвязей акционеров ООО СК "Чулпан-Жизнь" и лиц, под контролем ' +
        'либо значительным влиянием которых находится ООО СК "Чулпан-Жизнь"',
      onPress: () =>
        downloadFile({
          url: FILES.REACT_APP_SHAREHOLDERS_SCHEMA,
          filename: 'ShareholdersSchema',
          extension: 'pdf',
        }),
    },
  ];

  return (
    <ScreenLayout title={'О компании'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText>
            Страховая Компания «Чулпан-Жизнь» является специализированной
            страховой компанией, осуществляющей страхование жизни
            (регистрационный номер в едином государственном реестре субъектов
            страхового дела - 4001).
          </StyledText>

          <View style={{ marginTop: SPACINGS.s, gap: SPACINGS.s }}>
            <LinkCard
              title={'Лицензии СЛ № 4001 и СЖ № 4001 от 26.11.2019 г.'}
              onPress={() => {
                navigation.navigate('LicensesScreen');
              }}
            />
            {links.map((link, index) => (
              <DownloadCard
                key={index}
                title={link.title}
                onPress={link.onPress}
              />
            ))}
          </View>
        </PlainContainer>

        <PlainContainer spacing={'ml'} style={{ marginTop: SPACINGS.m }}>
          <StyledText>
            Перечень видов деятельности:
            {'\n'}• добровольное страхование жизни;
            {'\n'}• добровольное личное страхование, за исключением
            добровольного страхования жизни.
          </StyledText>
          <StyledText style={{ marginTop: SPACINGS.s }}>
            Перечень осуществляемых видов страхования:
            {'\n'}• страхование жизни на случай смерти, дожития до определенного
            возраста или срока либо наступления иного события;
            {'\n'}• страхование от несчастных случаев и болезней;
            {'\n'}• пенсионное страхование.
          </StyledText>
          <View style={{ marginTop: SPACINGS.s }}>
            <DownloadCard
              title={'Перечень осуществляемых видов страхования'}
              onPress={() =>
                downloadFile({
                  url: FILES.REACT_APP_PERECHEN_USLUG,
                  filename: 'PerechenUslug',
                  extension: 'jpg',
                })
              }
            />
          </View>
        </PlainContainer>

        <PlainContainer spacing={'ml'} style={{ marginTop: SPACINGS.m }}>
          <StyledText>
            ООО СК "Чулпан-Жизнь" является членом Всероссийского союза
            страховщиков, который приобрел статус саморегулируемой организации
            со дня внесения сведений в{' '}
            <Text style={{ textDecorationLine: 'underline' }}>
              единый реестр саморегулируемых организаций в сфере финансового
              рынка
            </Text>
            . Регистрационный номер, присвоенный в Реестре №152. Дата внесения
            сведений в Реестр 29 марта 2017 года.
          </StyledText>
          <View style={{ marginTop: SPACINGS.s }}>
            <LinkCard
              title={'Ссылка на единый реестр'}
              onPress={() =>
                Linking.openURL('https://ins-union.ru/vss/members/')
              }
            />
          </View>
          <StyledText style={{ marginTop: SPACINGS.m }}>
            ООО СК «Чулпан-Жизнь» создана 1 июня 2006 года. Единственным
            учредителем компании является АО Страховая компания “Чулпан” (доля
            участия - 100%). ООО СК «Чулпан-Жизнь» не входит в страховую группу.
          </StyledText>
          <StyledText style={{ marginTop: SPACINGS.s }}>
            За сравнительно короткий срок Страховая компания «Чулпан-Жизнь»
            превратилась в крупнейшего страховщика жизни в Поволжье,
            удерживающего лидирующие позиции среди страховщиков жизни в России.
            Важным показателем развития компании служит нетолько рост суммы
            сбора страховых взносов или выплат, но и признание компании на рынке
            страхования.
          </StyledText>
          <StyledText style={{ marginTop: SPACINGS.s }}>
            В марте 2011 года Страховая компания «Чулпан-Жизнь» стала
            победителем Поволжской национальной премии в области страхования
            «Серебряный зонт» в главной номинации - «Лучшая региональная
            страховая организация». Столь высокая награда служит подтверждением
            способности компании привести свои цели в соответствие с
            перспективами, тенденциями рынка и собственными возможностями, а
            также характеризует качество управления компании, ее потенциал.
            Положительная динамика работы Компании отражает ее способность
            переходить на новые качественные уровни развития.Общество имеет
            широко разветвленную сеть из 12 агентств по страхованию в различных
            регионах Республики Татарстан. С первых шагов своей деятельности
            Компания прочно позиционировалась на рынке страхования жизни и
            заявила о своем лидерстве.
          </StyledText>
          <StyledText style={{ marginTop: SPACINGS.s }}>
            Взвешенная политика компании позволяет полностью отвечать
            требованиям финансовой устойчивости и платежеспособности, выполнять
            своевременно принятые перед страхователями обязательства по выплате
            страховой суммы застрахованным, а также нести ответственность в
            течение действия договора страхования по риску причинения вреда
            жизни застрахованному.
          </StyledText>
          <StyledText style={{ marginTop: SPACINGS.s }}>
            Компания не останавливается на достигнутом и стремится к
            совершенствованию имеющихся видов страхования и внедрение новых, с
            учетом спроса на страховые услуги, конкурентной среды и возможных
            изменений в законодательстве.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
