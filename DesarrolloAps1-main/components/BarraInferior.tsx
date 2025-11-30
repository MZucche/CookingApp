import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function BarraInferior({ navigation }){
  
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconContainer} >
        <Ionicons name="home" size={24} color="#FFFFFF" onPress={() => navigation.navigate('Home')}/>
        <Text style={styles.label}>Inicio</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconContainer} >
        <MaterialCommunityIcons name="pot-mix" size={24} color="#FFFFFF" />
        <Text style={styles.label}>Recetas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconContainer} >
        <FontAwesome5 name="graduation-cap" size={24} color="#FFFFFF" />
        <Text style={styles.label}>Cursos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconContainer} >
        <Ionicons name="person" size={24} color="#FFFFFF" onPress={() => navigation.navigate('PerfilUsuario')}/>
        <Text style={styles.label}>Perfil</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1D1A31',
    paddingVertical: 10,
    justifyContent: 'space-around',
  },
  iconContainer: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 4,
  },
});
