import React from 'react';
import { View } from 'react-native';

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
    title: 'Лицензия СЛ №4001 от 26.11.2019 г.',
    url: FILES.REACT_APP_SL_4001_2019,
    filename: 'СЛ_4001_2019',
    extension: 'pdf',
  },
  {
    title: 'Лицензия СЖ №4001 от 26.11.2019 г.',
    url: FILES.REACT_APP_SZ_4001_2019,
    filename: 'СЖ_4001_2019',
    extension: 'pdf',
  },
];

export const LicenseReissueScreen = () => {
  return (
    <ScreenLayout title={'03.12.2019'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            О переоформлении лицензий ООО СК «Чулпан-Жизнь»
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            03.12.2019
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
            Решения Банка России в отношении участников финансового рынка
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Решением № 7596 от 26 ноября 2019 года Банк России принял решение о
            переоформлении лицензий ООО СК «Чулпан-Жизнь» (регистрационный номер
            записи в едином государственном реестре субъектов страхового дела
            4001) на осуществление страховой деятельности в связи с изменением
            места нахождения, почтового адреса и адреса, содержащегося в ЕГРЮЛ.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            В соответствии пунктом 1 статьи 32.5 Закона Российской Федерации от
            27.11.1992 №4015-1 «Об организации страхового дела в Российской
            Федерации» лицензии на осуществление добровольного личного
            страхования, за исключением добровольного страхования жизни СЛ №
            4001 от 26.11.2019; добровольного страхования жизни СЖ №4001 от
            26.11.2019 действуют со дня, следующего за днем принятия решения.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
