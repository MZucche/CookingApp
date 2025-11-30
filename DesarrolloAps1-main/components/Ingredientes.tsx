import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const IngredientItem = ({ 
  id,
  name, 
  amount, 
  unit, 
  baseAmount, 
  basePortions, 
  currentPortions,
  ingredients,
  setIngredients,
}) => {
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');

  // Calcular cantidad ajustada según porciones
  const adjustedAmount = Math.round((baseAmount * currentPortions / basePortions) * 10) / 10;

  const handleEdit = () => {
    setInputValue(adjustedAmount.toString());
    setShowInput(true);
  };

  const handleSave = () => {
  const newValue = parseFloat(inputValue);
  if (newValue && newValue > 0) {
    // Factor de ajuste
    const factor = newValue / adjustedAmount;

    const updatedIngredients = ingredients.map(ingredient => {
      if (ingredient.id === id) {
        return {
          ...ingredient,
          amount: Math.round(newValue),
          baseAmount: Math.round(newValue)
        };
      } else {
        const adjusted = Math.round(ingredient.amount * factor);
        return {
          ...ingredient,
          amount: adjusted,
          baseAmount: adjusted
        };
      }
    });

    setIngredients(updatedIngredients);
    setShowInput(false);
    setInputValue('');
  } else {
    Alert.alert('Error', 'Por favor ingresa un número válido mayor a 0');
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.nameText}>{name}:</Text>
      <View style={styles.amountContainer}>
        <Text style={styles.amountText}>
          {adjustedAmount} {unit}
        </Text>
        <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
          <Icon name="edit" size={14} color="#F97316" />
        </TouchableOpacity>
      </View>

      {/* Modal para editar cantidad */}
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
            <Text style={styles.inputTitle}>Editar {name}</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.textInput}
                value={inputValue}
                onChangeText={setInputValue}
                keyboardType="numeric"
                placeholder="Cantidad"
                placeholderTextColor="#9CA3AF"
              />
              <Text style={styles.unitText}>{unit}</Text>
            </View>
            <View style={styles.inputButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.cancelButton]}
                onPress={() => setShowInput(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.confirmButton]}
                onPress={handleSave}
              >
                <Text style={styles.confirmButtonText}>Guardar</Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#4B5563',
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 16,
    flex: 1,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountText: {
    color: '#D1D5DB',
    fontSize: 16,
    marginRight: 12,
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
  inputContainer: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    minWidth: 280,
  },
  inputTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  textInput: {
    backgroundColor: '#4B5563',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 16,
    flex: 1,
    marginRight: 8,
  },
  unitText: {
    color: '#D1D5DB',
    fontSize: 16,
    minWidth: 30,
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

export default IngredientItem;