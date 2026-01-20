import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

type StyledInputProps = TextInputProps & {
  isDirty?: boolean;
  isValid?: boolean;
};

export const StyledInput: React.FC<StyledInputProps> = ({
  isDirty,
  isValid,
  ...props
}) => {
  const showError = isDirty && isValid === false;
  const showSuccess = isDirty && isValid === true;

  return (
    <TextInput
      style={[
        styles.input,
        showError && styles.error,
        showSuccess && styles.success,
        props.style,
      ]}
      placeholderTextColor={COLORS.black}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    flex: 1,
    padding: SPACINGS.m,
    color: COLORS.black,
    borderRadius: 12,
    borderColor: COLORS.blackT25,
    borderWidth: 1,
  },
  error: {
    borderColor: COLORS.stateRed,
  },
  success: {
    borderColor: COLORS.stateSuccess,
  },
});
