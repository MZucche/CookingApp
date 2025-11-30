import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// ✅ Definición de tipos para las props
type StepCardProps = {
  stepNumber: number;
  description: string;
  onPress: () => void;
};

const StepCard: React.FC<StepCardProps> = ({ stepNumber, description, onPress }) => {
  return (
    <TouchableOpacity style={styles.stepCard} onPress={onPress}>
      <View style={styles.stepIconContainer}>
        <MaterialIcons name="restaurant" size={20} color="#333" />
      </View>
      <Text style={styles.stepNumber}>Paso {stepNumber}</Text>
      <Text style={styles.stepDescription}>{description}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  stepCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 15,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  stepIconContainer: {
    backgroundColor: '#E0E0E0',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  stepNumber: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  stepDescription: {
    color: '#666',
    fontSize: 14,
  },
});

export default StepCard;