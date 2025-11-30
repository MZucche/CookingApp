import React, { useState } from 'react';
import { TouchableOpacity, Image, StyleSheet, View, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const CampoIngresoFotos = ({ placeholder = "Agregar foto", onChangeImage }) => {
  const [imageUri, setImageUri] = useState(null);

  const pickImage = async () => {
    // Pedir permiso (puede variar según plataforma)
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Se necesitan permisos para acceder a las fotos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      if (onChangeImage) onChangeImage(result.assets[0].uri);
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={pickImage} activeOpacity={0.7}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : (
        <Text style={styles.placeholder}>{placeholder}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  placeholder: {
    color: '#877363',
    fontSize: 16,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
});

export default CampoIngresoFotos;