
import React from 'react';
import { TextInput } from 'react-native';
import { styles } from '../../screens/theme/app.theme';

interface Props {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
}

export const InputField = ({ value, onChange, placeholder }: Props) => {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      keyboardType="numeric"
    />
  );
};


