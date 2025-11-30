import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

const CampoIngresoTexto = ({ 
  placeholder, 
  secureTextEntry = false, 
  value, 
  onChangeText, 
  ...props 
}) => {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#877363"
      secureTextEntry={secureTextEntry}
      value={value}
      onChangeText={onChangeText}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#FFFFFF',
    color: '#1D1A31',
    borderRadius: 12,
    height: 45,
    paddingHorizontal: 16,
    marginBottom: 15,
  },
});

export default CampoIngresoTexto;