import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import BarraInferior from '../components/BarraInferior';
import BotonGeneral from '../components/BotonGeneral';
import CampoIngresoTexto from '../components/CampoIngresoTexto';
import HeaderTop from '../components/HeaderTop';

export default function RegistroUsuario({ navigation }) {
  const [email, setEmail] = useState('');
  const [alias, setAlias] = useState('');

  const handleRegisterUser = async () => {
    // Validar email con regex simple
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      alert('Por favor ingresa un email válido.');
      return;
    }

    if (!alias.trim()) {
      alert('El alias no puede estar vacío.');
      return;
    }

    try {
      /*
      // 1) Verificar si el alias ya existe en el backend
      const checkResponse = await fetch('https://tu-api.com/verificar-alias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alias: alias.trim() }),
      });
      const checkData = await checkResponse.json();

      if (!checkResponse.ok) {
        alert('Error al verificar alias, intenta nuevamente.');
        return;
      }

      if (checkData.enUso) {
        alert('El alias ya está en uso, por favor elige otro.');
        return;
      }

      // 2) Si alias no está en uso, enviar datos para registrar el usuario
      const datos = {
        email: email.trim(),
        alias: alias.trim(),
      };

      const response = await fetch('https://tu-api.com/registro-usuario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });

      const respuestaJSON = await response.json();

      if (response.ok) {
        alert('Registro exitoso. ¡Bienvenido!');
        setEmail('');
        setAlias('');
      } else {
        alert('Ocurrió un error en el registro. Revisa los datos.');
      }
      */

      // Mientras tanto, simular registro exitoso
      alert('Registro simulado exitoso (sin backend).');
      setEmail('');
      setAlias('');
    } catch (error) {
      console.error('Error en la conexión:', error);
      alert('No se pudo conectar con el servidor.');
    }
  };

  const handleRegisterStudent = () => {
    console.log('Registrarse como alumno');
    navigation.navigate('RegisterAlumno');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Registrarse como usuario" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Comienza a cocinar con miles de recetas y cursos
        </Text>

        <View style={styles.formContainer}>
          <CampoIngresoTexto
            placeholder="Ingrese mail"
            value={email}
            onChangeText={setEmail}
          />
          <CampoIngresoTexto
            placeholder="Ingrese alias"
            value={alias}
            onChangeText={setAlias}
          />

          <View style={{ marginTop: 50 }}>
            <BotonGeneral onPress={handleRegisterUser}>Registrarse como usuario</BotonGeneral>
            <BotonGeneral onPress={handleRegisterStudent}>Registrarse como alumno</BotonGeneral>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <BarraInferior navigation={navigation} />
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
  },
  footer: {},
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  formContainer: {
    marginHorizontal: 10,
    marginTop: 20,
  },
});
