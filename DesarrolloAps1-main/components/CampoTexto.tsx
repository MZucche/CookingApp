import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

const CampoTextoSoloLectura = ({ value, ...props }) => {
  return (
    <TextInput
      style={styles.input}
      value={value}
      editable={false}
      selectTextOnFocus={false}
      placeholderTextColor="#877363"
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#EAEAEA', // Gris claro para diferenciarlo
    color: '#1D1A31',
    borderRadius: 12,
    height: 45,
    paddingHorizontal: 16,
    marginBottom: 15,
    opacity: 0.8, // Le da apariencia de deshabilitado
  },
});

export default CampoTextoSoloLectura;
