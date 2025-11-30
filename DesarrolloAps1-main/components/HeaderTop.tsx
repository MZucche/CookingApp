import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const HeaderTop= ({ title = 'Título', onBackPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.arrowButton} onPress={onBackPress}>
        <Text style={styles.arrow}>{'←'}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.placeholder} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
    paddingHorizontal: 12,
  },
  arrowButton: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8,
  },
  arrow: {
    fontSize: 30,
    color: '#E5731A',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontSize: 18,
  },
  placeholder: {
    width: 40,
  },
});

export default HeaderTop;