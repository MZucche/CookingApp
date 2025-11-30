import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Modal, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const RecipeImage = ({ imageSource, onSave }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  const handleSave = () => {
    const newSavedState = !isSaved;
    setIsSaved(newSavedState);
    
    if (newSavedState) {
      setShowSavedMessage(true);
      setTimeout(() => setShowSavedMessage(false), 2000);
    }
    
    if (onSave) {
      onSave(newSavedState);
    }
  };

  // Función para manejar la fuente de la imagen
  const getImageSource = () => {
    if (imageSource) {
      // Si es una cadena, asumimos que es una URL
      if (typeof imageSource === 'string') {
        return { uri: imageSource };
      }
      // Si es un objeto, lo devolvemos tal como está (para imágenes locales)
      return imageSource;
    }
    // Imagen por defecto si no se proporciona ninguna
    return { uri: 'https://via.placeholder.com/350x200' };
  };

  return (
    <View style={styles.container}>
      <Image 
        source={getImageSource()}
        style={styles.image}
        resizeMode="cover"
      />
      <TouchableOpacity 
        onPress={handleSave}
        style={styles.saveButton}
      >
        <Icon 
          name={isSaved ? "bookmark" : "bookmark-border"} 
          size={24} 
          color={isSaved ? "#F97316" : "#FFFFFF"} 
        />
      </TouchableOpacity>

      {/* Modal de confirmación */}
      <Modal
        visible={showSavedMessage}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSavedMessage(false)}
      >
        <View style={styles.messageOverlay}>
          <View style={styles.messageContainer}>
            <Icon name="check-circle" size={24} color="#10B981" />
            <Text style={styles.messageText}>¡Receta guardada!</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  saveButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
  },
  messageOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  messageContainer: {
    backgroundColor: '#1F2937',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  messageText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default RecipeImage;