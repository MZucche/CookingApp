import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const InfoSection = ({ title, content }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.content}>{content}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  title: {
    color: '#F97316',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  content: {
    color: '#D1D5DB',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default InfoSection;