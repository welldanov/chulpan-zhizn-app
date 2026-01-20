import React from 'react';
import { Linking, Text, View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { LinkCard } from '@/components/card/LinkCard.tsx';

export const InfoClientsScreen = () => {
  return (
    <ScreenLayout title={'Информация для клиентов'}>
      <CustomScrollView>
        <View style={{ gap: SPACINGS.m }}>
          {/*Надзорная и контрольная функция*/}
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Надзорная и{'\n'}контрольная функция
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              Органом, осуществляющим полномочия по контролю и надзору за
              страховой деятельностью ООО СК «Чулпан-Жизнь» является{' '}
              <StyledText weight={'medium'}>
                Центральный банк Российской Федерации
              </StyledText>
              .
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              Адрес Центрального банка РФ: ул. Неглинная, 12, Москва, 107016
            </StyledText>
            <StyledText
              style={{ marginTop: SPACINGS.s, marginBottom: SPACINGS.s }}
            >
              Телефоны: 8 800 300-30-00 (для бесплатных звонков из регионов
              России), +7 499 300-30-00 (круглосуточно), факс: +7 495 621-64-65
            </StyledText>
            <LinkCard
              title={'Сайт — Центральный Банк\nРоссийской Федерации'}
              isNetworkRequired={false}
              onPress={() => Linking.openURL('https://cbr.ru/')}
            />
          </PlainContainer>
          {/*Обращение получателей страховых услуг*/}
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Обращение получателей{'\n'}страховых услуг
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              При возникновении вопросов о порядке, качестве, оперативности
              оказания страховых услуг, а также по другим вопросам, клиенты
              компании могут обращаться:
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              1. В центральный офис ООО СК «Чулпан-Жизнь»или в любое агентство
              по страхованию:
              {'\n'}- на бумажном носителе при личном обращении через
              работников, взаимодействующих с получателями страховых услуг;
              {'\n'}- в виде почтового отправления по адресу:423462, Российская
              Федерация, Республика Татарстан, Альметьевский район, г.
              Альметьевск, ул. Советская, д.178 или в любое агентство по
              страхованию;
              {'\n'}- в электронной форме по электронному адресу{' '}
              <Text style={{ textDecorationLine: 'underline' }}>
                life@chulpan.ru.
              </Text>
            </StyledText>
            <View style={{ gap: SPACINGS.s, marginTop: SPACINGS.s }}>
              <LinkCard
                title={'Обратиться по электронному адресу: life@chulpan.ru'}
                isNetworkRequired={false}
                onPress={() => Linking.openURL('mailto:life@chulpan.ru')}
              />
            </View>
            <StyledText
              style={{ marginTop: SPACINGS.m, marginBottom: SPACINGS.s }}
            >
              2. В Центральный Банк Российской Федерации:
              {'\n'}- на бумажном носителе по адресу: 107016, Москва, ул.
              Неглинная, 12
              {'\n'}- в электронной форме через Интернет приемную{' '}
              <Text style={{ textDecorationLine: 'underline' }}>
                https://www.cbr.ru/Reception
              </Text>
            </StyledText>
            <LinkCard
              title={'Сайт — Интернет-приемная'}
              isNetworkRequired={false}
              onPress={() => Linking.openURL('https://www.cbr.ru/Reception/')}
            />
            <StyledText
              style={{ marginTop: SPACINGS.m, marginBottom: SPACINGS.s }}
            >
              3. В саморегулируемую организацию – Всероссийский союз
              страховщиков:
              {'\n'}- на бумажном носителе в виде почтового отправления 115093,
              г. Москва, ул. Люсиновская, д. 27, стр. 3;
              {'\n'}- в электронной форме{' '}
              <Text style={{ textDecorationLine: 'underline' }}>
                mail@ins-union.ru
              </Text>
            </StyledText>
            <LinkCard
              title={'Обратиться по электронному адресу: mail@ins-union.ru'}
              isNetworkRequired={false}
              onPress={() => Linking.openURL('mailto:mail@ins-union.ru')}
            />
            <StyledText
              style={{ marginTop: SPACINGS.m, marginBottom: SPACINGS.s }}
            >
              4. В орган досудебного рассмотрения споров – в Службу Финансового
              уполномоченного:
              {'\n'}- на бумажном носителе 119017, г. Москва, Старомонетный
              пер., дом 3{'\n'}- в электронной форме{' '}
              <Text style={{ textDecorationLine: 'underline' }}>
                https://finombudsman.ru/contacts/.
              </Text>
            </StyledText>
            <LinkCard
              title={'Сайт — Служба Финансового уполномоченного'}
              isNetworkRequired={false}
              onPress={() =>
                Linking.openURL('https://finombudsman.ru/contacts/')
              }
            />
          </PlainContainer>
          {/*Информация о способах защиты прав получателей страховых услуг*/}
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Информация о способах защиты прав получателей страховых услуг
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              Получатель страховых услуг может использовать следующие способы
              защиты своих прав и интересов:
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              1. Досудебное урегулирование
              {'\n'}
              1.1 Обращение в страховую организацию;
              {'\n'}
              1.2 Обращение с жалобой в Центральный Банк Российской Федерации;
              {'\n'}
              1.3 Обращение к Финансовому уполномоченному по урегулированию
              спора до 500 000 рублей.
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              2. Судебное урегулирование
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              Получатель страховых услуг имеет право обратиться с
              соответствующим заявлением в суд.
            </StyledText>
          </PlainContainer>
          {/*Рекомендации получателю страховых услуг по включению в обращение к страховой организации информации и документов*/}
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Рекомендации получателю страховых услуг по включению в обращение к
              страховой организации информации и документов
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              Получатель страховых услуг при обращении к страховой организации
              указывает следующую информацию и прикладывает следующие документы
              (при наличии):
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              1) номер договора, заключенного между потребителем страховых услуг
              и страховой организацией;
              {'\n'}
              2) изложение существа требований и фактических обстоятельств, на
              которых основаны заявленные требования, а также доказательства,
              подтверждающие эти обстоятельства;
              {'\n'}
              3) наименование подразделения, должности, фамилии, имени, отчества
              (при наличии) работника страховой организации, действия
              (бездействия) которого обжалуются;
              {'\n'}
              4) копии документов, подтверждающих изложенные в обращении
              обстоятельства.
            </StyledText>
          </PlainContainer>
          {/*Рекомендации по подготовке обращения в страховую организацию*/}
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Рекомендации по подготовке обращения в страховую организацию
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              1. Обращение получателя страховых услуг можно подготовить:
              {'\n'}- с указанием страховой организации (ООО СК «Чулпан-Жизнь»)
              без адресного получателя;
              {'\n'}- на имя директора ООО СК «Чулпан-Жизнь»;
              {'\n'}- на имя конкретного получателя с указанием фамилии, имени,
              отчества, должности и подразделения.
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              2. В обращении получателя страховых услуг должны быть в
              обязательном порядке указаны:
              {'\n'}- Фамилия, имя, отчество (при наличии) – для получателя
              страховых услуг - физического лица;
              {'\n'}- Наименование - для получателя страховых услуг -
              юридического лица;
              {'\n'}- Почтовый адрес, адрес электронной почты, телефон;
              {'\n'}- Подтверждение полномочий представителя или адвоката при
              подаче ими обращений от имени получателя страховых услуг;
              {'\n'}- Подпись для обращений на бумажном носителе. Для
              получателей страховых услуг - юридических лиц необходимо указание
              фамилии, имени, отчества (при наличии) лица, подписавшего
              обращение и подтверждение полномочий данного подписанта о
              представлении интересов юридического лица;
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              При отсутствии вышеуказанной информации обращение получателя
              страховых услуг в соответствие с п.4.1.8 «Базового стандарта
              защиты прав и интересов физических и юридических лиц – получателей
              финансовых услуг, оказываемых членами саморегулируемых
              организаций, объединяющих страховые организации» может быть
              оставлено без ответа.
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.s }}>
              3. Для оперативного и всестороннего рассмотрения обращения
              получателя страховых услуг в обращении рекомендуется указать:
              {'\n'}- номер договора, заключенного между получателем страховых
              услуг и страховой организацией;
              {'\n'}- изложение существа требований и фактических обстоятельств,
              на которых основаны заявленные требования, а также доказательства,
              подтверждающие эти обстоятельства;
              {'\n'}- наименование подразделения, должности, фамилии, имени,
              отчества (при наличии) работника страховой организации, действия
              (бездействия) которого обжалуются;
              {'\n'}- копии документов, подтверждающих изложенные в обращении
              обстоятельства;
              {'\n'}- иные доказательства (видео, аудиозаписи, документы и
              прочие), которые могут оказать содействие в рассмотрении
              обращения.
            </StyledText>
          </PlainContainer>
          {/*Рекомендации по направлению обращений в электронной форме*/}
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Рекомендации по направлению обращений в электронной форме
            </StyledText>
            <StyledText
              style={{ marginTop: SPACINGS.s, marginBottom: SPACINGS.s }}
            >
              Обращения получателя страховых услуг в электронной форме могут
              быть переданы в ООО СК «Чулпан-Жизнь» путем направления на
              электронный адрес приема обращений{' '}
              <Text style={{ textDecorationLine: 'underline' }}>
                life@chulpan.ru
              </Text>
            </StyledText>
            <LinkCard
              title={'Обратиться по электронному адресу: life@chulpan.ru'}
              isNetworkRequired={false}
              onPress={() => Linking.openURL('mailto:life@chulpan.ru')}
            />
            <StyledText style={{ marginTop: SPACINGS.m }}>
              Обращения получателей страховых услуг в электронной форме,
              направленные на другие адреса электронной почты или другими
              способами, признаются не поступившими в страховую организацию.
            </StyledText>
          </PlainContainer>
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
