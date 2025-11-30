import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/BotonGeneral';

const DescriptionSection = ({ onShowDescription }) => {
  return (
    <View style={styles.descriptionContainer}>
      <Text style={styles.descriptionLabel}>Descripción completa</Text>
      <Button onPress={onShowDescription}>+</Button>
    </View>
  );
};

const styles = StyleSheet.create({
  descriptionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  descriptionLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});

export default DescriptionSection;