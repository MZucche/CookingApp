import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import HeaderTop from '../components/HeaderTop';
import ImageCarousel from '../components/Carrusel';
import BarraInferior from '../components/BarraInferior';
import BotonGeneral from '../components/BotonGeneral';
import { fakeRecipes, fakeCourses } from '../constants/mockData';
import { AuthContext } from '../context/AuthContext';

export default function Home({ navigation }) {
  const [recipes, setRecipes] = useState(fakeRecipes);
  const [courses, setCourses] = useState(fakeCourses);

  // Extraemos isLoggedIn y logout del contexto
  const { isLoggedIn, logout } = useContext(AuthContext);

  const handleAuthButton = () => {
    if (isLoggedIn) {
      logout();
      Alert.alert('Sesión cerrada', 'Has cerrado sesión exitosamente');
    } else {
      navigation.navigate('Login');
    }
  };

  const handleRecipePress = (recipe) => {
    navigation.navigate('DetalleReceta', { recetaId: recipe.id });
  };

  const handleCoursePress = (course) => {
    navigation.navigate('DetalleCurso', { cursoId: course.id });
  };

  return (
    <View style={styles.container}>
      <HeaderTop title="Cocina con recetas de calidad" onBackPress={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.carouselSection}>
          <Text style={styles.subtitle}>Últimas Recetas</Text>
          <ImageCarousel 
            images={recipes.map(recipe => ({
              source: recipe.image,
              onPress: () => handleRecipePress(recipe),
            }))}
            height={225}
            autoScroll={true}
            autoScrollInterval={5000}
          />
        </View>

        <View style={styles.carouselSection}>
          <Text style={styles.subtitle}>Últimos Cursos</Text>
          <ImageCarousel 
            images={courses.map(course => ({
              source: course.image,
              onPress: () => handleCoursePress(course),
            }))}
            height={225}
            autoScroll={true}
            autoScrollInterval={5000}
          />
        </View>

        <BotonGeneral onPress={handleAuthButton}>
          {isLoggedIn ? 'Cerrar sesión' : 'Iniciar sesión'}
        </BotonGeneral>
      </ScrollView>

      <BarraInferior navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1D1A31',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 0,
  },
  carouselSection: {
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
    color: '#FFFFFF',
    paddingLeft: 5,
  },
});
