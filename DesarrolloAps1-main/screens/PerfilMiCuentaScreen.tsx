import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import HeaderTop from '../components/HeaderTop';
import CampoTextoSoloLectura from '../components/CampoTexto'; // ✅ Import correcto
import BotonGeneral from '../components/BotonGeneral';
import BarraInferior from '../components/BarraInferior';

// 📦 Si usás esto, instalá primero: npm install @react-native-async-storage/async-storage
// import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CuentaScreen({ navigation }) {
  const [usuario, setUsuario] = useState(null);

  // 🧠 Simulación de carga de usuario desde AsyncStorage
  // useEffect(() => {
  //   const cargarUsuario = async () => {
  //     try {
  //       const jsonValue = await AsyncStorage.getItem('usuario');
  //       if (jsonValue != null) {
  //         const userData = JSON.parse(jsonValue);
  //         setUsuario(userData);
  //         console.log('Usuario cargado:', userData);
  //       }
  //     } catch (e) {
  //       console.error('Error al cargar usuario', e);
  //     }
  //   };

  //   cargarUsuario();
  // }, []);

  const handleCambiarContrasena = () => {
    navigation.navigate('CambioContraseña');
  };

  const handleRegistrarseAlumno = () => {
    navigation.navigate('RegisterAlumno');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Mi perfil" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Cuenta</Text>

        {/* ✅ Campos de solo lectura con datos mock o reales */}
        <CampoTextoSoloLectura value={usuario?.nombre || 'usuario_example'} />
        <CampoTextoSoloLectura value={usuario?.email || 'example@mail.com'} />
        <CampoTextoSoloLectura value="********" secureTextEntry />

        <View style={{ marginTop: 30 }}>
          <BotonGeneral onPress={handleCambiarContrasena}>Cambiar contraseña</BotonGeneral>
          <BotonGeneral onPress={handleRegistrarseAlumno}>Registrarse como Alumno</BotonGeneral>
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
  header: {
    borderBottomWidth: 1,
    borderColor: '#3A3750',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#3A3750',
    marginBottom: 20,
  },
  footer: {},
});
