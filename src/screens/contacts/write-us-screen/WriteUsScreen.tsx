import React, { useCallback, useState } from 'react';
import { View } from 'react-native';

import {
  regComment,
  regEmail,
  regName,
  regPhone,
  regText,
} from '@/constants/regConst.ts';
import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { StyledInput } from '@/components/input/StyledInput.tsx';
import { StyledButton } from '@/components/button/StyledButton.tsx';

import { useInput } from '@/hooks/useInput/useInput.ts';
import { IMainBaseInput } from '@/types/InputType.ts';
import { MailService } from '@/enteties/mail/mail.service.ts';

export const WriteUsScreen = () => {
  const [isError, setIsError] = useState(false);
  const [response, setResponse] = useState<
    'pending' | 'fulfilled' | 'rejected' | null
  >(null);

  const inputs: IMainBaseInput[] = [
    {
      input: {
        placeholder: 'Ваше ФИО',
        keyboardType: 'default',
      },
      additional: {},
      validators: useInput('', { isEmpty: true, regExp: regName }),
    },
    {
      input: {
        placeholder: 'Ваш номер телефона',
        keyboardType: 'phone-pad',
      },
      additional: {},
      validators: useInput('', { isEmpty: true, regExp: regPhone }),
    },
    {
      input: {
        placeholder: 'Электронная почта',
        keyboardType: 'email-address',
      },
      additional: {},
      validators: useInput('', { isEmpty: true, regExp: regEmail }),
    },
    {
      input: {
        placeholder: 'Тема вопроса',
        keyboardType: 'default',
      },
      additional: {},
      validators: useInput('', { isEmpty: true, regExp: regText }),
    },
    {
      input: {
        placeholder: 'Комментарий',
        keyboardType: 'default',
      },
      additional: {
        multiline: true,
        numberOfLines: 4,
      },
      validators: useInput('', { isEmpty: true, regExp: regComment }),
    },
  ];

  const showIfNotValid = () => {
    const allInputs = inputs.map(i => i.validators);

    if (!isError) return allInputs.some(v => v.isDirty && !v.isValid);
    else return allInputs.some(v => !v.isValid);
  };

  const resetResponseState = useCallback(() => {
    if (response) {
      setResponse(null);
    }
  }, [response, setResponse]);

  const sendWriteUsMail = async () => {
    const mailData = {
      userName: inputs[0].validators.value,
      phone: inputs[1].validators.value,
      email: inputs[2].validators.value,
      theme: inputs[3].validators.value,
      comment: inputs[4].validators.value,
    };

    if (
      inputs[0].validators.value !== '' &&
      inputs[1].validators.value !== '' &&
      inputs[2].validators.value !== '' &&
      inputs[3].validators.value !== '' &&
      inputs[4].validators.value !== '' &&
      inputs[0].validators.isValid &&
      inputs[1].validators.isValid &&
      inputs[2].validators.isValid &&
      inputs[3].validators.isValid &&
      inputs[4].validators.isValid
    ) {
      setResponse('pending');
      const res = await MailService.postWriteMailer(mailData).then();

      if (res.status === 200) {
        setResponse('fulfilled');

        setIsError(false);
        inputs.forEach(i => i.validators.reset());
      } else {
        setResponse('rejected');
      }
    } else {
      setIsError(true);
    }
  };

  return (
    <ScreenLayout title={'Напишите нам'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText
            weight={'medium'}
            size={'medium'}
            color={COLORS.blue}
            style={{ textAlign: 'center', marginBottom: SPACINGS.m }}
          >
            Напишите нам
          </StyledText>
          <View style={{ gap: SPACINGS.s, marginBottom: SPACINGS.m }}>
            {inputs.map((el, index) => (
              <StyledInput
                key={index}
                {...el.additional}
                placeholder={el.input.placeholder}
                keyboardType={el.input.keyboardType}
                value={el.validators.value}
                onChangeText={v => {
                  resetResponseState();
                  el.validators.onChangeText(v);
                }}
                onBlur={el.validators.onBlur}
                isValid={
                  !isError || el.validators.isValid
                    ? el.validators.isValid
                    : false
                }
                isDirty={isError ? true : el.validators.isDirty}
              />
            ))}
            {showIfNotValid() && (
              <StyledText
                size={'extra-small'}
                weight={'medium'}
                color={COLORS.stateRed}
                style={{ textAlign: 'center' }}
              >
                Проверьте корректность введенных данных
              </StyledText>
            )}
            {response === 'pending' && (
              <StyledText
                size={'extra-small'}
                weight={'medium'}
                color={COLORS.stateSuccess}
                style={{ textAlign: 'center' }}
              >
                Отправка данных...
              </StyledText>
            )}
            {response === 'fulfilled' && (
              <StyledText
                size={'extra-small'}
                weight={'medium'}
                color={COLORS.stateSuccess}
                style={{ textAlign: 'center' }}
              >
                Данные успешно отправлены
              </StyledText>
            )}
            {response === 'rejected' && (
              <StyledText
                size={'extra-small'}
                weight={'medium'}
                color={COLORS.stateRed}
                style={{ textAlign: 'center' }}
              >
                Ошибка сервера
              </StyledText>
            )}
          </View>
          <View style={{ alignItems: 'center' }}>
            <StyledButton
              width={'m'}
              text={'Отправить'}
              onPress={sendWriteUsMail}
            />
          </View>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
