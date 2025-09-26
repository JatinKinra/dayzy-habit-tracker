import React from 'react';
import { TextInput, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface InputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  autoFocus?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
}

export const Input: React.FC<InputProps> = ({
  placeholder,
  value,
  onChangeText,
  onSubmitEditing,
  style,
  textStyle,
  autoFocus = false,
  multiline = false,
  numberOfLines = 1,
}) => {
  return (
    <TextInput
      style={[styles.input, style, textStyle]}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmitEditing}
      autoFocus={autoFocus}
      multiline={multiline}
      numberOfLines={numberOfLines}
      placeholderTextColor="#9CA3AF"
      returnKeyType="done"
      blurOnSubmit={true}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
});

export default Input; 