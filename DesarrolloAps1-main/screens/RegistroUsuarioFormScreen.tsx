import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import BarraInferior from '../components/BarraInferior';
import CampoIngresoTexto from '../components/CampoIngresoTexto';
import HeaderTop from '../components/HeaderTop';
import CampoIngresoFotos from '../components/CampoIngresoFoto';
import BotonGeneral from '../components/BotonGeneral';

export default function RegistroDatosUsuario({ navigation }) {
  // Estados para todos los inputs
  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [fotoPerfil, setFotoPerfil] = useState(null);
  const [contrasena, setContrasena] = useState('');
  const [confirmarContrasena, setConfirmarContrasena] = useState('');

  const handleRegister = async () => {
    // Validaciones básicas
    if (!nombre || !direccion || !fotoPerfil || !contrasena || !confirmarContrasena) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    if (contrasena !== confirmarContrasena) {
      alert('Las contraseñas no coinciden.');
      return;
    }

    // Puedes agregar más validaciones acá (longitud contraseña, formato, etc)

    const datos = {
      nombre,
      direccion,
      fotoPerfil: fotoPerfil?.base64 || null,
      contrasena,
    };

    console.log('Enviando datos al backend:', datos);

    /* try {
      const response = await fetch('https://tu-api.com/registro-datos-usuario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos),
      });

      const respuestaJSON = await response.json();

      if (response.ok) {
        console.log('Registro exitoso:', respuestaJSON);
        // Navegar a otra pantalla o mostrar mensaje de éxito
      } else {
        console.error('Error en el registro:', respuestaJSON);
        alert('Ocurrió un error al registrarte. Revisa los datos.');
      }
    } catch (error) {
      console.error('Error al hacer POST:', error);
      alert('No se pudo conectar con el servidor.');
    } */
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Registrarse como usuario" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Utiliza la contraseña que te enviamos al mail
        </Text>

        <View style={styles.formContainer}>
          <CampoIngresoTexto placeholder="Ingrese nombre" value={nombre} onChangeText={setNombre} />
          <CampoIngresoTexto placeholder="Ingrese dirección" value={direccion} onChangeText={setDireccion} />
          <CampoIngresoFotos placeholder="Cargar foto de perfil" onChangeImage={setFotoPerfil} />
          <CampoIngresoTexto
            placeholder="Ingrese contraseña"
            secureTextEntry={true}
            value={contrasena}
            onChangeText={setContrasena}
          />
          <CampoIngresoTexto
            placeholder="Confirmar contraseña"
            secureTextEntry={true}
            value={confirmarContrasena}
            onChangeText={setConfirmarContrasena}
          />

          <View style={{ marginTop: 50 }}>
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
