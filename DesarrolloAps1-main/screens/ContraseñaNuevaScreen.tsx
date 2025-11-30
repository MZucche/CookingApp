import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import HeaderTop from '../components/HeaderTop';
import CampoIngresoTexto from '../components/CampoIngresoTexto';
import BotonGeneral from '../components/BotonGeneral';
import BarraInferior from '../components/BarraInferior';

export default function NuevaContraseñaScreen({ navigation }) {
  const [nuevaContraseña, setNuevaContraseña] = useState('');
  const [confirmarContraseña, setConfirmarContraseña] = useState('');

  const handleSetNewPassword = () => {
    if (!nuevaContraseña || !confirmarContraseña) {
      alert('Por favor completá ambos campos');
      return;
    }

    if (nuevaContraseña !== confirmarContraseña) {
      alert('Las contraseñas no coinciden');
      return;
    }

    // Aquí iría la lógica para actualizar la contraseña (comentada para evitar errores)
    /*
    try {
      const response = await fetch('https://tu-api.com/recupero/establecer-contraseña', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nuevaContraseña,
        }),
      });
      const json = await response.json();
      if (response.ok) {
        alert('Contraseña establecida correctamente');
        navigation.navigate('Login');
      } else {
        alert('Error al establecer la contraseña: ' + json.message);
      }
    } catch (error) {
      alert('No se pudo conectar con el servidor');
    }
    */

    // Solo para demo:
    console.log('Nueva contraseña:', nuevaContraseña);
    alert('Contraseña establecida correctamente');
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Nueva contraseña" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Ingresá tu nueva contraseña</Text>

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
          <BotonGeneral onPress={handleSetNewPassword}>Guardar contraseña</BotonGeneral>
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
