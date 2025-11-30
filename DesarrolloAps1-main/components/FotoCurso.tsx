import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const CourseImage = ({ imageUri, courseName }) => {
  return (
    <View style={styles.imageContainer}>
      <Image
        source={{ uri: imageUri }}
        style={styles.courseImage}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    marginVertical: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  courseImage: {
    width: '100%',
    height: 200,
  },
});

export default CourseImage;