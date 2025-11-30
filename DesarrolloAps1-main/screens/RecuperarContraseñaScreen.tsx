import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import HeaderTop from '../components/HeaderTop';
import CampoIngresoTexto from '../components/CampoIngresoTexto';
import BotonGeneral from '../components/BotonGeneral';
import BarraInferior from '../components/BarraInferior';

export default function RecuperoContrasena({ navigation }) {
  const [email, setEmail] = useState('');

  const validarEmail = (email) => {
    // Validación básica de formato email
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleEnviar = () => {
    if (!email.trim()) {
      alert('Por favor, ingresa tu mail');
      return;
    }
    if (!validarEmail(email)) {
      alert('Ingresa un mail válido');
      return;
    }

    console.log('Recuperar contraseña para:', email);

    // Aquí iría la llamada al backend, por ejemplo:
    /*
    fetch('https://tu-api.com/recupero-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('Te enviamos un código al mail');
          navigation.navigate('VerificacionToken', { email });
        } else {
          alert('Error: ' + data.message);
        }
      })
      .catch(() => alert('Error de conexión'));
    */

    // Simulación:
    alert('Te enviamos un código al mail');
    navigation.navigate('VerificacionToken', { email });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Recuperar contraseña" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Ingresá tu mail para recuperar la contraseña</Text>
        <CampoIngresoTexto
          placeholder="Ingrese su mail"
          value={email}
          onChangeText={setEmail}
        />

        <View style={styles.buttonContainer}>
          <BotonGeneral onPress={handleEnviar}>Enviar</BotonGeneral>
        </View>
      </View>

      <View style={styles.footer}>
        <BarraInferior navigation={navigation}/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1D1A31',
  },
  header: {},
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  footer: {},
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: 30,
  },
});
