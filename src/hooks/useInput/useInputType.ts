import { BlurEvent } from 'react-native';

export interface Ivalidators {
  value: string;
  isValid: boolean;
  isDirty: boolean;
  isEmpty: boolean;
  regExpError: boolean;
  setValue: (i: string) => void;
  reset: () => void;
  onChangeText: (text: string) => void;
  onBlur?: (e: BlurEvent) => void;
}
