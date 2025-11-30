import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const PortionEditor = ({ portions, onPortionChange }) => {
  const [showOptions, setShowOptions] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleOptionSelect = (option) => {
    setShowOptions(false);
    
    switch (option) {
      case 'multiply':
        onPortionChange(portions * 2);
        break;
      case 'divide':
        onPortionChange(Math.max(1, Math.floor(portions / 2)));
        break;
      case 'manual':
        setShowInput(true);
        setInputValue(portions.toString());
        break;
    }
  };

  const handleManualInput = () => {
    const newValue = parseInt(inputValue);
    if (newValue && newValue > 0) {
      onPortionChange(newValue);
      setShowInput(false);
      setInputValue('');
    } else {
      Alert.alert('Error', 'Por favor ingresa un número válido mayor a 0');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.portionsText}>Porciones: {portions}</Text>
      <TouchableOpacity 
        onPress={() => setShowOptions(true)} 
        style={styles.editButton}
      >
        <Icon name="edit" size={16} color="#F97316" />
      </TouchableOpacity>

      {/* Modal para opciones */}
      <Modal
        visible={showOptions}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowOptions(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          onPress={() => setShowOptions(false)}
        >
          <View style={styles.optionsContainer}>
            <TouchableOpacity 
              style={styles.option}
              onPress={() => handleOptionSelect('multiply')}
            >
              <Text style={styles.optionText}>Multiplicar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.option}
              onPress={() => handleOptionSelect('divide')}
            >
              <Text style={styles.optionText}>Dividir</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.option}
              onPress={() => handleOptionSelect('manual')}
            >
              <Text style={styles.optionText}>Ingresar cantidad</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Modal para input manual */}
      <Modal
        visible={showInput}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowInput(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          onPress={() => setShowInput(false)}
        >
          <View style={styles.inputContainer}>
            <Text style={styles.inputTitle}>Ingresa la cantidad de porciones</Text>
            <TextInput
              style={styles.textInput}
              value={inputValue}
              onChangeText={setInputValue}
              keyboardType="numeric"
              placeholder="Cantidad"
              placeholderTextColor="#9CA3AF"
            />
            <View style={styles.inputButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.cancelButton]}
                onPress={() => setShowInput(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.confirmButton]}
                onPress={handleManualInput}
              >
                <Text style={styles.confirmButtonText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  portionsText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginRight: 8,
  },
  editButton: {
    padding: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsContainer: {
    backgroundColor: '#374151',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4B5563',
    minWidth: 150,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#4B5563',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  inputContainer: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    minWidth: 280,
  },
  inputTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  textInput: {
    backgroundColor: '#4B5563',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 16,
  },
  inputButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#6B7280',
  },
  confirmButton: {
    backgroundColor: '#F97316',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PortionEditor;