import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import BarraInferior from '../components/BarraInferior';
import BotonGeneral from '../components/BotonGeneral';
import CampoIngresoTexto from '../components/CampoIngresoTexto';
import HeaderTop from '../components/HeaderTop';
import CampoPicker from '../components/CampoOpciones';
import CampoIngresoFotos from '../components/CampoIngresoFoto';

export default function RegisterScreen({ navigation }) {
  const [medioPago, setMedioPago] = useState(null);
  const [numeroTarjeta, setNumeroTarjeta] = useState('');
  const [titular, setTitular] = useState('');
  const [vencimiento, setVencimiento] = useState('');
  const [cvv, setCvv] = useState('');
  const [edad, setEdad] = useState('');
  const [numeroTramite, setNumeroTramite] = useState('');
  const [fotoFrente, setFotoFrente] = useState(null); // { uri, type, name }
  const [fotoDorso, setFotoDorso] = useState(null);

  const handleRegister = async () => {
    if (
      !medioPago ||
      !numeroTarjeta ||
      !titular ||
      !vencimiento ||
      !cvv ||
      !edad ||
      !numeroTramite ||
      !fotoFrente ||
      !fotoDorso
    ) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    if (!/^\d{16,19}$/.test(numeroTarjeta)) {
      alert('El número de tarjeta debe tener entre 16 y 19 dígitos numéricos.');
      return;
    }

    if (!/^\d{2}\/\d{2}$/.test(vencimiento)) {
      alert('El vencimiento debe tener el formato XX/XX.');
      return;
    }

    if (!/^\d{3}$/.test(cvv)) {
      alert('El CVV debe tener 3 dígitos numéricos.');
      return;
    }

    const formData = new FormData();
    formData.append('medioPago', medioPago);
    formData.append('numeroTarjeta', numeroTarjeta);
    formData.append('titular', titular);
    formData.append('vencimiento', vencimiento);
    formData.append('cvv', cvv);
    formData.append('edad', edad);
    formData.append('numeroTramite', numeroTramite);

    formData.append('fotoFrente', {
      uri: fotoFrente.uri,
      type: fotoFrente.type || 'image/jpeg',
      name: fotoFrente.name || 'frente.jpg',
    } as any);

    formData.append('fotoDorso', {
      uri: fotoDorso.uri,
      type: fotoDorso.type || 'image/jpeg',
      name: fotoDorso.name || 'dorso.jpg',
    } as any);

    try {
      const response = await fetch('http://localhost:8080/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      const json = await response.json();

      if (response.ok) {
        alert('Registro exitoso!');
        console.log('Respuesta backend:', json);
      } else {
        alert('Error en el registro');
        console.log('Error:', json);
      }
    } catch (error) {
      alert('Error en la red');
      console.log('Error:', error);
    }
  };

  const opcionesMedioPago = [
    { label: 'Crédito', value: 'credito' },
    { label: 'Débito', value: 'debito' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HeaderTop title="Registrarse como alumno" onBackPress={() => navigation.goBack()} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Agrega tu tarjeta de crédito para poder inscribirte en los cursos!
        </Text>

        <CampoPicker
          placeholder="Medio de pago"
          options={opcionesMedioPago}
          selectedValue={medioPago}
          onValueChange={setMedioPago}
        />

        <CampoIngresoTexto
          placeholder="Número de tarjeta"
          value={numeroTarjeta}
          onChangeText={setNumeroTarjeta}
        />

        <View style={styles.row}>
          <View style={[styles.halfInput, styles.halfInputLeft]}>
            <CampoIngresoTexto placeholder="Titular" value={titular} onChangeText={setTitular} />
          </View>
          <View style={styles.halfInput}>
            <CampoIngresoTexto placeholder="Vencimiento" value={vencimiento} onChangeText={setVencimiento} />
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.halfInput, styles.halfInputLeft]}>
            <CampoIngresoTexto placeholder="CVV" value={cvv} onChangeText={setCvv} />
          </View>
          <View style={styles.halfInput}>
            <CampoIngresoTexto placeholder="Edad" value={edad} onChangeText={setEdad} />
          </View>
        </View>

        <CampoIngresoFotos placeholder="Cargar foto DNI frente" onChangeImage={setFotoFrente} />
        <CampoIngresoFotos placeholder="Cargar foto DNI dorso" onChangeImage={setFotoDorso} />

        <CampoIngresoTexto
          placeholder="Número de trámite"
          value={numeroTramite}
          onChangeText={setNumeroTramite}
        />

        <View style={{ marginTop: 30 }}>
          <BotonGeneral onPress={handleRegister}>Registrarse</BotonGeneral>
        </View>
      </View>

      <View style={styles.footer}>
        <BarraInferior navigation={navigation} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1D1A31' },
  header: {},
  content: { flex: 1, paddingHorizontal: 20 },
  footer: {},
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    flex: 1,
  },
  halfInputLeft: {
    marginRight: 10,
  },
});
