import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import StepCard from '../components/Pasos'; // Componente personalizado
import Button from '../components/BotonGeneral'; // Componente personalizado Button
import StepPopup from '../components/PopUpPasos'; // Popup de pasos
import HeaderTop from '../components/HeaderTop';

// Tipo para los datos de cada paso
interface StepData {
  id: number;
  description: string;
  detailedDescription?: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
}


// Props para ImagenReceta
interface ImagenRecetaProps {
  source: ImageSourcePropType;
}
const ImagenReceta: React.FC<ImagenRecetaProps> = ({ source }) => {
  return (
    <View style={styles.imageContainer}>
      <Image source={source} style={styles.recipeImage} />
    </View>
  );
};

// Props para RecipeDetailScreen si necesitas tiparlo, en este caso solo navigation (de react-navigation)
interface RecipeDetailScreenProps {
  navigation: {
    goBack: () => void;
  };
}

const RecipeDetailScreen: React.FC<RecipeDetailScreenProps> = ({ navigation }) => {
  const [showStepPopup, setShowStepPopup] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const recipeSteps: StepData[] = [
    {
      id: 1,
      description: 'Preparar los ingredientes necesarios',
      detailedDescription:
        'Reúne todos los ingredientes: milanesas, papas, aceite, sal y condimentos. Lava y pela las papas.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      id: 2,
      description: 'Mezclar los ingredientes secos',
      detailedDescription: 'Sazona las milanesas con sal, pimienta y los condimentos de tu preferencia.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      id: 3,
      description: 'Añadir los líquidos y mezclar bien',
      detailedDescription: 'Calienta el aceite en una sartén grande a fuego medio-alto.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      id: 4,
      description: 'Hornear a 180°C por 30 minutos',
      detailedDescription: 'Cocina las milanesas hasta que estén doradas por ambos lados, aproximadamente 3-4 minutos por lado.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      id: 5,
      description: 'Dejar enfriar antes de servir',
      detailedDescription: 'Corta las papas en bastones y fríelas hasta que estén doradas y crujientes. Sirve caliente.',
      imageUrl: null,
      videoUrl: null,
    },
  ];

  const handleStepPress = (stepId: number) => {
    const stepIndex = recipeSteps.findIndex((step) => step.id === stepId);
    if (stepIndex !== -1) {
      setCurrentStepIndex(stepIndex);
      setShowStepPopup(true);
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < recipeSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const closeStepPopup = () => {
    setShowStepPopup(false);
  };

  const handleReviewPress = () => {
    Alert.alert('Reseñas', 'Viendo reseñas');
  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.stepsSection}>

        <HeaderTop title="Milanesa con papas fritas" onBackPress={() => navigation.goBack()} />
        <ImagenReceta source={require('../assets/Tarta.jpg')} />
        
        <Text style={styles.stepsTitle}>Pasos a seguir</Text>

        <View style={styles.stepsList}>
          {recipeSteps.map((step) => (
            <StepCard
              key={step.id}
              stepNumber={step.id}
              description={step.description}
              onPress={() => handleStepPress(step.id)}
            />
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button onPress={handleReviewPress}>Agregar reseña</Button>
      </View>

      <StepPopup
        visible={showStepPopup}
        onClose={closeStepPopup}
        stepData={recipeSteps[currentStepIndex]}
        currentStepIndex={currentStepIndex}
        totalSteps={recipeSteps.length}
        onNextStep={handleNextStep}
        onPreviousStep={handlePreviousStep}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A30',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  imageContainer: {
    width: '100%',
    height: 200,
  },
  recipeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  stepsSection: {
    padding: 15,
    backgroundColor: '#1A1A30',
  },
  stepsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FFFFFF',
  },
  stepsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  buttonContainer: {
    padding: 20,
    backgroundColor: '#1A1A30',
  },
});

export default RecipeDetailScreen;
