import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
  Alert, // Importar Alert desde React Native
} from 'react-native';
import BotonGeneral from './BotonGeneral';

const { width, height } = Dimensions.get('window');

interface CourseModalProps {
  visible: boolean;
  onClose: () => void;
  onVolverAlCurso: () => void;
  courseName: string;
  message: string;
  primaryButtonText: string;
  secondaryButtonText?: string;
  onConfirm?: () => void;
}

const CourseModalConfirmacion: React.FC<CourseModalProps> = ({
  visible,
  onClose,
  onVolverAlCurso,
  courseName,
  message,
  primaryButtonText,
  secondaryButtonText,
  onConfirm,
}) => {
  const [confirmacionExitosa, setConfirmacionExitosa] = useState(false);

  const handleConfirmarInscripcion = () => {
    // Lógica para confirmar la inscripción
    if (onConfirm) {
      onConfirm();
    }
    // Mostrar alerta de inscripción
    Alert.alert('¡Inscripto!', 'Has confirmado tu inscripción exitosamente.');
    // Marcar la confirmación como exitosa
    setConfirmacionExitosa(true);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.content}>
            <Text style={styles.title}>{courseName}</Text>
            <View style={styles.messageContainer}>
              <Text style={styles.message}>{message}</Text>
            </View>

            {/* Botón de confirmar inscripción */}
                <TouchableOpacity style={styles.greenButton} onPress={handleConfirmarInscripcion}>
                    <Text style={styles.greenButtonText}>Confirmar Inscripción</Text>
                </TouchableOpacity>


            {/* Mensaje de confirmación exitosa */}
            {confirmacionExitosa && (
              <Text style={styles.successText}>¡Confirmación exitosa!</Text>
            )}

            <TouchableOpacity style={styles.orangeButton} onPress={onVolverAlCurso}>
                <Text style={styles.orangeButtonText}>{secondaryButtonText}</Text>
            </TouchableOpacity>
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
    orangeButton: {
    backgroundColor: '#E5731A', // naranja
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 15,
    width: '15%',
    },
    orangeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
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
  greenButton: {
  backgroundColor: '#4CD964', // verde claro
  borderRadius: 12,
  paddingVertical: 10,
  paddingHorizontal: 20,
  alignItems: 'center',
  marginBottom: 15,
  width:'15%',
},
greenButtonText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
}
,
  successText: {
    color: '#4CD964',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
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
});

export default CourseModalConfirmacion;