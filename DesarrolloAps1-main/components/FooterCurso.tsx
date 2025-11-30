import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CourseFooter = ({ price, onEnroll }) => {
  return (
    <View style={styles.footer}>
      <Text style={styles.priceText}>
        Precio final: ${price.toLocaleString()}
      </Text>
      <TouchableOpacity style={styles.enrollButton} onPress={onEnroll}>
        <Text style={styles.enrollButtonText}>Inscribirse</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#2C2C54',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#404040',
  },
  priceText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
  },
  enrollButton: {
    backgroundColor: '#E5731A',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  enrollButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CourseFooter;