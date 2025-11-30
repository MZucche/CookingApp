import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import BotonGeneral from './BotonGeneral'

const { width, height } = Dimensions.get('window');

interface CourseModalProps {
  visible: boolean;
  onClose: () => void;
  onVolverAlCurso: () => void;
  courseName: string;
  message: string;
  primaryButtonText: string;
}

const CourseModal: React.FC<CourseModalProps> = ({
  visible,
  onClose,
  onVolverAlCurso,
  courseName,
  message,
  primaryButtonText,
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Contenido del modal */}
          <View style={styles.content}>
            {/* Título */}
            <Text style={styles.title}>{courseName}</Text>
            
            {/* Mensaje principal */}
            <View style={styles.messageContainer}>
              <Text style={styles.message}>{message}</Text>
            </View>
            
            {/* Botón principal dinámico */}
            <BotonGeneral onPress={onVolverAlCurso}>
              {primaryButtonText}
            </BotonGeneral>
            
      
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.85,
    maxHeight: height * 0.7,
    backgroundColor: '#2C2C54',
    borderRadius: 15,
    overflow: 'hidden',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  messageContainer: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
    width: '100%',
  },
  message: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 20,
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  descriptionText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 15,
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 20,
    width: '80%',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default CourseModal;