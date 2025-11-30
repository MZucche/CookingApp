import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet,SafeAreaView } from 'react-native';

// Importar componentes
import HeaderTop from '../components/HeaderTop';
import RecipeImage from '../components/ImagenReceta';
import StarRating from '../components/Estrellas';
import PortionEditor from '../components/EditorDePorcion';
import IngredientItem from '../components/Ingredientes';
import InfoSection from '../components/SeccionInfo';

export default function MilanesaConPapasFritas({ navigation }) {
  const [portions, setPortions] = useState(5);
  const basePortions = 5;
  
  const [ingredients, setIngredients] = useState([
    { id: 1, name: "Huevos", amount: 3, unit: "🥚", baseAmount: 3 },
    { id: 2, name: "Bola de lomo", amount: 2, unit: "kg", baseAmount: 2 },
    { id: 3, name: "Pan rallado", amount: 200, unit: "gr", baseAmount: 200 },
    { id: 4, name: "Papas", amount: 500, unit: "gr", baseAmount: 500 },
    { id: 5, name: "Aceite", amount: 250, unit: "ml", baseAmount: 250 }
  ]);

  const handlePortionChange = (newPortions) => {
    setPortions(newPortions);
  };

  const handleIngredientAmountChange = (ingredientId, newAmount) => {
    setIngredients(prevIngredients =>
      prevIngredients.map(ingredient =>
        ingredient.id === ingredientId
          ? { ...ingredient, amount: newAmount }
          : ingredient
      )
    );
  };

  const handleReviewPress = () => {
    console.log('Navegar a reseñas');
    // Aquí puedes navegar a la pantalla de reseñas
  };

  const handleSaveRecipe = (isSaved) => {
    console.log('Receta guardada:', isSaved);
    // Aquí puedes manejar la lógica de guardar la receta
  };

  const handleCookPress = () => {
    console.log('¡A cocinar!');
    // Aquí puedes navegar a la pantalla de cocción
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderTop 
        title="Milanesa con papas fritas" 
        onBackPress={() => navigation.goBack()}
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.content}>
          {/* Imagen de la receta */}
          <RecipeImage 
            imageSource={require('../assets/Tarta.jpg')} // Imagen local
            onSave={handleSaveRecipe}
          />

          {/* Valoración */}
          <StarRating 
            rating={4}
            onReviewPress={handleReviewPress}
          />

          {/* Sección de Ingredientes */}
          <View style={styles.ingredientsSection}>
            <View style={styles.ingredientsHeader}>
              <Text style={styles.sectionTitle}>Ingredientes</Text>
              <PortionEditor 
                portions={portions} 
                onPortionChange={handlePortionChange}
              />
            </View>
            
            <View style={styles.ingredientsContainer}>
              {ingredients.map((ingredient) => (
              <IngredientItem
                key={ingredient.id}
                id={ingredient.id}
                name={ingredient.name}
                amount={ingredient.amount}
                unit={ingredient.unit}
                baseAmount={ingredient.baseAmount}
                basePortions={basePortions}
                currentPortions={portions}
                ingredients={ingredients}
                setIngredients={setIngredients}
              />
            ))}

            </View>
          </View>

          {/* Información adicional */}
          <InfoSection 
            title="Tipo"
            content="Empanizado de carne"
          />

          <InfoSection 
            title="Descripción"
            content="Milanesas tiernas con papas fritas. Ideal para la familia"
          />

          {/* Botón de cocinar */}
          <TouchableOpacity 
            style={styles.cookButton}
            onPress={handleCookPress}
          >
            <Text style={styles.cookButtonText}>¡A cocinar!</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20, // Espacio adicional al final
  },
  content: {
    padding: 16,
  },
  ingredientsSection: {
    marginBottom: 24,
  },
  ingredientsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#F97316',
    fontSize: 20,
    fontWeight: '600',
  },
  ingredientsContainer: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
  },
  cookButton: {
    backgroundColor: '#F97316',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 20, // Reducido para mejor espaciado
  },
  cookButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});