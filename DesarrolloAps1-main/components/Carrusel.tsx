import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  FlatList,
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';


const { width: screenWidth } = Dimensions.get('window');

const ImageCarousel = ({ 
  images = [], 
  height = 250, 
  autoScroll = true, 
  autoScrollInterval = 5000,
  showPagination = true,
  imageStyle = {},
  containerStyle = {}
}) => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll opcional
  useEffect(() => {
    if (!autoScroll || images.length <= 1) return;

    const timer = setInterval(() => {
      if (currentIndex < images.length - 1) {
        setCurrentIndex(currentIndex + 1);
        flatListRef.current?.scrollToIndex({
          index: currentIndex + 1,
          animated: true,
        });
      } else {
        setCurrentIndex(0);
        flatListRef.current?.scrollToIndex({
          index: 0,
          animated: true,
        });
      }
    }, autoScrollInterval);

    return () => clearInterval(timer);
  }, [currentIndex, images.length, autoScroll, autoScrollInterval]);

  const renderImage = ({ item, index }) => (
    <View style={styles.imageContainer}>
      <Image 
        source={item} 
        style={styles.image} 
        resizeMode="contain" 
      />
    </View>
  );

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const goToSlide = (index) => {
    setCurrentIndex(index);
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
    });
  };

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, { height }, containerStyle]}>
      <FlatList
        ref={flatListRef}
        data={images}
        renderItem={renderImage}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(data, index) => ({
          length: screenWidth,
          offset: screenWidth * index,
          index,
        })}
      />
      
      {/* Indicadores de puntos - opcional */}
      {showPagination && images.length > 1 && (
        <View style={styles.pagination}>
          {images.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.dot,
                currentIndex === index ? styles.activeDot : styles.inactiveDot,
              ]}
              onPress={() => goToSlide(index)}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1D1A31',
  },
   imageContainer: {
    width: screenWidth,
    height: 200, // Altura fija para todas las imágenes
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1D1A31', // Fondo del carrusel
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 8,
  },
  activeDot: {
    backgroundColor: '#E5731A',
  },
  inactiveDot: {
    backgroundColor: '#C7C7CC',
  },
});

export default ImageCarousel;