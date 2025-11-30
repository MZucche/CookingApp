import './gesto-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Button, ScrollView, StyleSheet } from 'react-native';
import { AuthProvider } from './context/AuthContext';



// Importá todas las pantallas necesarias
import SplashScreen from './screens/SplashScreen';
import NoConnectionScreen from './screens/NoConnectionScreen';
import HomeScreen from './screens/HomeScreen';
import Recipe from './screens/RecetaScreen';
import RecipeDetailScreen from './screens/PasosScreen';
import DetallesCursoScreen from './screens/DetallesCursoScreen';


import Login from './screens/LoginScreen';
import RegisterAlumnoScreen from './screens/RegistroAlumnoScreen';
import CambioContraseñaScreen from './screens/CambioContraseñaScreen';
import RegisterUsuarioScreen from './screens/RegistroUsuarioScreen';
import RegistroDatosUsuario from './screens/RegistroUsuarioFormScreen';
import VerificacionToken from './screens/VerificarTokenScreen';
import RecuperoContrasena from './screens/RecuperarContraseñaScreen';
import NuevaContraseñaScreen from './screens/ContraseñaNuevaScreen';
import PerfilUsuario from './screens/PerfilScreen';
import CuentaScreen from './screens/PerfilMiCuentaScreen';




const Stack = createStackNavigator();

const MenuScreen = ({ navigation }) => (
  <ScrollView contentContainerStyle={styles.container}>
    <Button title="Ir a Splash" onPress={() => navigation.navigate('Splash')} />
    <Button title="Ir a Home" onPress={() => navigation.navigate('Home')} />
    <Button title="Ir a Sin conexión" onPress={() => navigation.navigate('NoConnection')} />
    <Button title="Ir a Receta" onPress={() => navigation.navigate('Recipe')} />
    <Button title="Ir a Detalle de Receta" onPress={() => navigation.navigate('RecipeDetailScreen')} />
    <Button title="Ir a Detalles del Curso" onPress={() => navigation.navigate('DetallesCurso')} />


    <Button title="Ir a Login" onPress={() => navigation.navigate('Login')} />
    <Button title="Ir a Registro Alumno" onPress={() => navigation.navigate('RegisterAlumno')} />
    <Button title="Ir a Registro Usuario" onPress={() => navigation.navigate('RegisterUsuario')} />
    <Button title="Ir a Registro Datos Usuario" onPress={() => navigation.navigate('RegistroDatosUsuario')} />
    <Button title="Ir a Verificacion Token" onPress={() => navigation.navigate('VerificacionToken')} />
    <Button title="Ir a Cambio de Contraseña" onPress={() => navigation.navigate('CambioContraseña')} />
    <Button title="Ir a Recuperar Contraseña" onPress={() => navigation.navigate('RecuperoContrasena')} />
    <Button title="Ir a Nueva Contraseña" onPress={() => navigation.navigate('NuevaContraseña')} />
    <Button title="Ir a Perfil Usuario" onPress={() => navigation.navigate('PerfilUsuario')} />
    <Button title="Ir a Mi Cuenta" onPress={() => navigation.navigate('CuentaScreen')} />
  

  </ScrollView>
);

export default function App() {
  return (

  <AuthProvider>
      <NavigationContainer>

        <Stack.Navigator initialRouteName="Menu" screenOptions={{ headerShown: true }}>
          <Stack.Screen name="Menu" component={MenuScreen} />
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="NoConnection" component={NoConnectionScreen} />
          <Stack.Screen name="Recipe" component={Recipe} />
          <Stack.Screen name="RecipeDetailScreen" component={RecipeDetailScreen} />
          <Stack.Screen name="DetallesCurso" component={DetallesCursoScreen} />

          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="RegisterAlumno" component={RegisterAlumnoScreen} />
          <Stack.Screen name="RegisterUsuario" component={RegisterUsuarioScreen} />
          <Stack.Screen name="RegistroDatosUsuario" component={RegistroDatosUsuario} />
          <Stack.Screen name="VerificacionToken" component={VerificacionToken} />
          <Stack.Screen name="CambioContraseña" component={CambioContraseñaScreen} />
          <Stack.Screen name="RecuperoContrasena" component={RecuperoContrasena} />
          <Stack.Screen name="NuevaContraseña" component={NuevaContraseñaScreen} />
          <Stack.Screen name="PerfilUsuario" component={PerfilUsuario} />
          <Stack.Screen name="CuentaScreen" component={CuentaScreen} />
        </Stack.Navigator>

      </NavigationContainer>
  </AuthProvider>
  
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
    justifyContent: 'center',
  },
});
