import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import HeaderTop from '../components/HeaderTop';
import CourseImage from '../components/FotoCurso';
import CourseInfo from '../components/InfoCursos';
import DescriptionSection from '../components/DescripcionCurso';
import Button from '../components/BotonGeneral';
import CourseFooter from '../components/FooterCurso';
import CourseModal from '../components/PopUpSinCupo'; // Importar el modal renombrado
import PopUpConfirmacion from '../components/PopUpConfirmacion'; // Importar el modal de confirmación

export default function CourseDetailScreen({ courseId }) {
  const navigation = useNavigation();
  
  // Estados para controlar la visibilidad de los modales
  const [showNoCuposModal, setShowNoCuposModal] = useState(false);
  const [showInscripcionModal, setShowInscripcionModal] = useState(false);
  
  // Datos simulados (en una app real vendrían de la BD)
  const [courseData] = useState({
    id: courseId || 1,
    name: 'Curso 1 de cocina aprende a cocinar!',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
    modalidad: 'Presencial',
    dias: 'Lunes',
    horario: '14hs-18hs',
    duracion: '30/4 - 30/6',
    sede: 'UADE',
    precio: 150000,
    hasMultipleSeats: true,
    // Simulación de disponibilidad de cupos
    cuposDisponibles: 0, // Cambiar este valor para simular: 0 = sin cupos, >0 = con cupos
    cuposMaximos: 20,
  });

  const handleEditSede = () => {
    Alert.alert('Editar Sede', 'Aquí se mostraría el selector de sedes');
  };

  const handleShowDescription = () => {
    Alert.alert('Descripción', 'Mostrando descripción...');
  };

  // Función modificada para manejar la inscripción
  const handleEnroll = () => {
    // Verificar si hay cupos disponibles
    if (courseData.cuposDisponibles <= 0) {
      // No hay cupos, mostrar modal
      setShowNoCuposModal(true);
    } else {
      // Hay cupos, mostrar modal de confirmación
      setShowInscripcionModal(true);
    }
  };

  const handleDataSede = () => {
    Alert.alert('Datos Sede', 'Mostrando datos de sede');
  };

  // Funciones para cerrar los modales
  const handleCloseModal = () => {
    setShowNoCuposModal(false);
    setShowInscripcionModal(false);
  };

  // Función para el botón "Volver al curso" del modal
  const handleVolverAlCurso = () => {
    setShowNoCuposModal(false);
    setShowInscripcionModal(false);
    // Aquí puedes agregar lógica adicional si es necesario
  };

  // Función para confirmar inscripción
  const handleConfirmarInscripcion = () => {
    setShowInscripcionModal(false);
    Alert.alert('¡Éxito!', `¡Inscripción exitosa! Cupos restantes: ${courseData.cuposDisponibles - 1}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HeaderTop (componente ya existente) */}
      <View style={styles.header}>
        <HeaderTop 
          title={courseData.name} 
          onBackPress={() => navigation.goBack()} 
        />
      </View>
      
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Imagen del curso */}
        <CourseImage 
          imageUri={courseData.image} 
          courseName={courseData.name} 
        />
        
        {/* Nombre del curso */}
        <Text style={styles.courseName}>{courseData.name}</Text>
        
        {/* Información del curso */}
        <View style={styles.infoContainer}>
          <CourseInfo label="Modalidad" value={courseData.modalidad} onEdit={false} />
          <CourseInfo label="Días" value={courseData.dias} onEdit={false} />
          <CourseInfo label="Horario" value={courseData.horario} onEdit={false} />
          <CourseInfo label="Duración" value={courseData.duracion} onEdit={false} />
          <CourseInfo 
            label="Sede" 
            value={courseData.sede} 
            isEditable={courseData.hasMultipleSeats}
            onEdit={handleEditSede}
          />
          {/* Mostrar cupos disponibles para testing */}
          <CourseInfo 
            label="Cupos" 
            value={`${courseData.cuposDisponibles}/${courseData.cuposMaximos}`} 
            onEdit={false} 
          />
        </View>
        
        {/* Sección de descripción completa */}
        <DescriptionSection onShowDescription={handleShowDescription} />
        
        {/* Botón de datos sede */}
        <Button onPress={handleDataSede}>
          Datos Sede
        </Button>
        
        {/* Espaciado para el footer fijo */}
        <View style={styles.footerSpacer} />
      </ScrollView>
      
      {/* Footer fijo con precio e inscripción */}
      <CourseFooter 
        price={courseData.precio}
        onEnroll={handleEnroll}
      />

      {/* Modal de No Cupos */}
      <CourseModal
        visible={showNoCuposModal}
        onClose={handleCloseModal}
        onVolverAlCurso={handleVolverAlCurso}
        courseName={courseData.name}
        message="NO HAY CUPO EN ESTE CURSO!"
        primaryButtonText="Volver al curso"
      />

      <PopUpConfirmacion
        visible={showInscripcionModal}
        onClose={handleCloseModal}
        onVolverAlCurso={handleVolverAlCurso}
        courseName={courseData.name}
        message="¿Deseas confirmar tu inscripción?"
        primaryButtonText="Confirmar Inscripción"
        secondaryButtonText='Volver al curso' // Botón secundario opcional
        onConfirm={handleConfirmarInscripcion} // Nueva función para confirmar inscripción
        
      />

      {/* Modal de Inscripción Exitosa */}
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2C54',
  },
  header: {},
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  courseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'left',
  },
  infoContainer: {
    marginBottom: 20,
  },
  footerSpacer: {
    height: 120,
  },
});