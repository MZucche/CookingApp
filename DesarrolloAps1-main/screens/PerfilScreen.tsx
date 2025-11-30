import React, { useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import HeaderTop from '../components/HeaderTop';
import BarraInferior from '../components/BarraInferior';
import BotonGeneral from '../components/BotonGeneral';
import { AuthContext } from '../context/AuthContext';

export default function PerfilUsuario({ navigation }) {
  const { isLoggedIn } = useContext(AuthContext);

  const handleCuenta = () => {
    navigation.navigate('CuentaScreen');
  };

  const handleMisRecetas = () => {
    console.log('Presionaste: Mis recetas');
  };

  const handleRecetasGuardadas = () => {
    console.log('Presionaste: Recetas guardadas');
  };

  const handleCursos = () => {
    console.log('Presionaste: Cursos');
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  const handleRegister = () => {
    navigation.navigate('RegisterUsuario');
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <HeaderTop title="Mi perfil" onBackPress={() => navigation.goBack()} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>
            Veo que no estás logueado. Inicia sesión o crea una cuenta para acceder a tu perfil.
          </Text>

          <View style={{ marginTop: 50 }}>
            <BotonGeneral onPress={handleLogin}>Iniciar sesión</BotonGeneral>
            <BotonGeneral onPress={handleRegister}>Registrarse</BotonGeneral>
          </View>
        </View>

        <View style={styles.footer}>
          <BarraInferior navigation={navigation} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Mi perfil" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <View style={styles.optionContainer} onTouchStart={handleCuenta}>
          <Text style={styles.optionText}>Cuenta</Text>
        </View>

        <View style={styles.optionContainer} onTouchStart={handleMisRecetas}>
          <Text style={styles.optionText}>Mis recetas</Text>
        </View>

        <View style={styles.optionContainer} onTouchStart={handleRecetasGuardadas}>
          <Text style={styles.optionText}>Recetas guardadas</Text>
        </View>

        <View style={styles.optionContainer} onTouchStart={handleCursos}>
          <Text style={styles.optionText}>Cursos</Text>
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
  optionContainer: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderColor: '#3A3750',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
});
