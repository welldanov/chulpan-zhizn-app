import { KeyboardTypeOptions } from 'react-native';
import { Ivalidators } from '@/hooks/useInput/useInputType.ts';

export interface InputType {
  placeholder?: string | undefined;
  keyboardType?: KeyboardTypeOptions;
  value?: string | number | readonly string[];
}

export interface IMainBaseInput {
  input: Input;
  additional: {},
  validators: Ivalidators;
}

export interface Input extends InputType {
  width?: string;
  label?: string;
}
