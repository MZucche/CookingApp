import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import HeaderTop from '../components/HeaderTop';
import CampoIngresoTexto from '../components/CampoIngresoTexto';
import BotonGeneral from '../components/BotonGeneral';
import BarraInferior from '../components/BarraInferior';

export default function CambioContraseñaScreen({ navigation }) {
  const [contraseñaActual, setContraseñaActual] = useState('');
  const [nuevaContraseña, setNuevaContraseña] = useState('');
  const [confirmarContraseña, setConfirmarContraseña] = useState('');

  const handleChangePassword = () => {
    if (!contraseñaActual || !nuevaContraseña || !confirmarContraseña) {
      alert('Por favor completá todos los campos');
      return;
    }

    if (nuevaContraseña !== confirmarContraseña) {
      alert('Las contraseñas no coinciden');
      return;
    }

    // Aquí iría la lógica para cambiar la contraseña (comentada para evitar errores)
    /*
    try {
      // Llamada al backend para actualizar la contraseña
      const response = await fetch('https://tu-api.com/cambiar-contraseña', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contraseñaActual,
          nuevaContraseña,
        }),
      });
      const json = await response.json();
      if (response.ok) {
        alert('Contraseña cambiada correctamente');
        navigation.goBack();
      } else {
        alert('Error al cambiar la contraseña: ' + json.message);
      }
    } catch (error) {
      alert('No se pudo conectar con el servidor');
    }
    */

    // Solo para demo:
    console.log('Contraseña actual:', contraseñaActual);
    console.log('Nueva contraseña:', nuevaContraseña);
    alert('Contraseña cambiada correctamente');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Cambiar contraseña" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Actualizá tu contraseña</Text>

        <CampoIngresoTexto
          placeholder="Contraseña actual"
          secureTextEntry
          value={contraseñaActual}
          onChangeText={setContraseñaActual}
        />
        <CampoIngresoTexto
          placeholder="Nueva contraseña"
          secureTextEntry
          value={nuevaContraseña}
          onChangeText={setNuevaContraseña}
        />
        <CampoIngresoTexto
          placeholder="Confirmar nueva contraseña"
          secureTextEntry
          value={confirmarContraseña}
          onChangeText={setConfirmarContraseña}
        />

        <View style={{ marginTop: 30 }}>
          <BotonGeneral onPress={handleChangePassword}>Cambiar contraseña</BotonGeneral>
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
});
