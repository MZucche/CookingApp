import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Button from '../components/BotonGeneral';

const { width, height } = Dimensions.get('window');

// ✅ Tipos para los datos de paso
type StepData = {
  description?: string;
  imageUrl?: string;
  videoUrl?: string;
  detailedDescription?: string;
};

// ✅ Tipado de props
type StepPopupProps = {
  visible: boolean;
  onClose: () => void;
  stepData?: StepData;
  currentStepIndex: number;
  totalSteps: number;
  onNextStep: () => void;
  onPreviousStep: () => void;
};

const StepPopup: React.FC<StepPopupProps> = ({
  visible,
  onClose,
  stepData,
  currentStepIndex,
  totalSteps,
  onNextStep,
  onPreviousStep,
}) => {
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.popupContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>Milanesas con papas fritas</Text>

            <View style={styles.stepInfo}>
              <View style={styles.stepIconContainer}>
                <MaterialIcons name="restaurant" size={24} color="#FF6B35" />
              </View>
              <View style={styles.stepTextContainer}>
                <Text style={styles.stepNumber}>Paso {currentStepIndex + 1}</Text>
                <Text style={styles.stepDescription}>
                  {stepData?.description || 'Descripción del paso'}
                </Text>
              </View>
            </View>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.mediaContainer}>
              {stepData?.videoUrl ? (
                <View style={styles.videoPlaceholder}>
                  <TouchableOpacity style={styles.playButton}>
                    <MaterialIcons name="play-arrow" size={32} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.videoText}>Video del paso</Text>
                </View>
              ) : (
                <Image
                  source={
                    stepData?.imageUrl
                      ? { uri: stepData.imageUrl }
                      : require('../assets/Tarta.jpg')
                  }
                  style={styles.stepImage}
                  resizeMode="cover"
                />
              )}
            </View>

            {stepData?.detailedDescription && (
              <View style={styles.detailsContainer}>
                <Text style={styles.detailsText}>{stepData.detailedDescription}</Text>
              </View>
            )}
          </ScrollView>

          <View style={styles.buttonsContainer}>
            {!isLastStep && (
              <Button onPress={onNextStep} style={styles.nextButton}>
                Paso siguiente
              </Button>
            )}

            <Button
              onPress={isFirstStep ? () => {} : onPreviousStep}
              style={[
                styles.previousButton,
                isFirstStep && styles.disabledButton,
              ]}
              disabled={isFirstStep}
            >
              Paso anterior
            </Button>

            <Button onPress={onClose} style={styles.backButton}>
              Volver a los pasos
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popupContainer: {
    width: width * 0.95,
    height: height * 0.95,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#1A1A30',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
    textAlign: 'center',
  },
  stepInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  stepTextContainer: {
    flex: 1,
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  stepDescription: {
    fontSize: 14,
    color: '#CCCCCC',
    marginTop: 2,
  },
  content: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  mediaContainer: {
    marginBottom: 20,
  },
  videoPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: 'transparent',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  videoText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  stepImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  detailsContainer: {
    backgroundColor: '#F8F8F8',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  detailsText: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
  },
  buttonsContainer: {
    padding: 20,
    paddingTop: 10,
    backgroundColor: '#1A1A30',
  },
  nextButton: {
    backgroundColor: '#FF6B35',
    marginBottom: 10,
    borderRadius: 8,
    paddingVertical: 12,
  },
  previousButton: {
    backgroundColor: '#666666',
    marginBottom: 10,
    borderRadius: 8,
    paddingVertical: 12,
  },
  disabledButton: {
    backgroundColor: '#333333',
    opacity: 0.5,
  },
  backButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 12,
  },
});

export default StepPopup;
