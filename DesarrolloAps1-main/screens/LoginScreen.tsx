import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import BarraInferior from '../components/BarraInferior';
import BotonGeneral from '../components/BotonGeneral';
import CampoIngresoTexto from '../components/CampoIngresoTexto';
import HeaderTop from '../components/HeaderTop';
import { AuthContext } from '../context/AuthContext';  // <<< Importa el contexto

export default function LoginScreen({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const { login } = useContext(AuthContext);

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = async () => {
    if (!validarEmail(usuario)) {
      alert('Por favor, ingresa un email válido.');
      return;
    }

    const datos = {
      usuario,
      contrasena,
    };

    console.log('Enviando datos al backend:', datos);
    login();
    // Simulación de login exitoso directo:
    

    Alert.alert('¡Éxito!', 'Has iniciado sesión correctamente.');
    navigation.navigate('Home');  // <<< Opcional: redirigir a Home

    /*
    try {
      const response = await fetch('https://tu-api.com/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos),
      });

      const respuestaJSON = await response.json();

      if (response.ok) {
        console.log('Login exitoso:', respuestaJSON);
        setIsLoggedIn(true);   // <<< Cambia estado a logueado
        Alert.alert('¡Éxito!', 'Has iniciado sesión correctamente.');
        navigation.navigate('Home');
      } else {
        console.error('Error en el login:', respuestaJSON);
        alert('Usuario o contraseña incorrectos.');
      }
    } catch (error) {
      console.error('Error al hacer POST:', error);
      alert('No se pudo conectar con el servidor.');
    }
    */
  };

  const handleForgotPassword = () => {
    navigation.navigate('RecuperoContrasena');
  };

  const handleRegister = () => {
    navigation.navigate('RegisterUsuario');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Iniciar sesión" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Comienza a cocinar con miles de recetas y cursos</Text>

        <View style={styles.formContainer}>
          <CampoIngresoTexto 
            placeholder="Ingrese usuario" 
            value={usuario}
            onChangeText={setUsuario}
          />
          <CampoIngresoTexto 
            placeholder="Ingrese contraseña" 
            secureTextEntry={true}
            value={contrasena}
            onChangeText={setContrasena}
          />

          <View style={{ marginTop: 50 }}>
            <BotonGeneral onPress={handleLogin}>Iniciar sesión</BotonGeneral>
            <BotonGeneral onPress={handleForgotPassword}>Recuperar contraseña</BotonGeneral>
            <BotonGeneral onPress={handleRegister}>Registrarse como usuario</BotonGeneral>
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
