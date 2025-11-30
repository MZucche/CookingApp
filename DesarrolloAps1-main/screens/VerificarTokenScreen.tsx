import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput } from 'react-native';
import HeaderTop from '../components/HeaderTop';
import BarraInferior from '../components/BarraInferior';
import BotonGeneral from '../components/BotonGeneral';

export default function VerificacionToken({ navigation, route }) {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputs = Array(6).fill(0).map(() => useRef(null));

  const email = route?.params?.email || '';

  const handleChange = (text, index) => {
    if (/^\d$/.test(text)) {
      const newCode = [...code];
      newCode[index] = text;
      setCode(newCode);
      if (index < 5) {
        inputs[index + 1].current.focus();
      }
    } else if (text === '') {
      const newCode = [...code];
      newCode[index] = '';
      setCode(newCode);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (code[index] === '' && index > 0) {
        inputs[index - 1].current.focus();
      }
      const newCode = [...code];
      newCode[index] = '';
      setCode(newCode);
    }
  };

  const handleConfirm = async () => {
    const token = code.join('');
    if (token.length < 6) {
      alert('Por favor, ingrese los 6 dígitos del token.');
      return;
    }

    console.log('Verificando token:', token, 'para email:', email);

    /* try {
      const response = await fetch('https://tu-api.com/verificar-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token }),
      });

      const result = await response.json();

      if (response.ok) {
        alert('Token válido. Podés continuar.');
        // Navegar a la siguiente pantalla
        // navigation.navigate('CompletarRegistro', { email });
      } else {
        alert('Token inválido o expirado. Intenta de nuevo.');
      }
    } catch (error) {
      alert('Error de conexión. Intenta más tarde.');
      console.error(error);
    } */

    // Demo sin backend:
    alert('Simulación: token válido. Podés continuar.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderTop title="Verificación de token" onBackPress={() => navigation.goBack()} />

      <View style={styles.content}>
        <Text style={styles.title}>Ingresá el código de 6 dígitos que te enviamos a:</Text>
        <Text style={styles.email}>{email}</Text>

        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputs[index]}
              style={styles.otpInput}
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              placeholder="•"
              placeholderTextColor="#888"
              autoFocus={index === 0}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <BotonGeneral onPress={handleConfirm}>Confirmar</BotonGeneral>
        </View>
      </View>

      <BarraInferior navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1D1A31' },
  content: { flex: 1, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  email: { color: '#aaa', fontSize: 16, marginBottom: 30, textAlign: 'center' },
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '80%' },
  otpInput: {
    width: 45,
    height: 55,
    backgroundColor: '#2E2B45',
    color: '#fff',
    borderRadius: 10,
    fontSize: 24,
    textAlign: 'center',
  },
  buttonContainer: { marginTop: 40, width: '100%', paddingHorizontal: 20 },
});
