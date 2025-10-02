import React, { useState } from 'react';
import { Text, TextInput, Button, View, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';

export default function App() {
  const { control, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  // Se elimina 'sessionMessage' ya que usaremos Alert para el resultado

  const onSubmit = async () => {
    setIsLoading(true);
    // Datos a enviar en el body de la petición POST
    const postBody = {
      "User_name": "GaelC",
      "contraseña": "123456789"
    };
    
    try {
      // URL de prueba para peticiones POST. Se recomienda reemplazar con tu API real.
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postBody),
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const jsonResponse = await response.json();
      
      // Muestra un mensaje de éxito con el ID de la respuesta
      Alert.alert(
        "¡Petición exitosa! 🎉",
        `Datos enviados:\nUsuario: ${postBody.User_name}\nContraseña: ${postBody.contraseña}\n\nRespuesta de la API (ID): ${jsonResponse.id}`
      );

    } catch (error) {
      // Muestra un mensaje de error
      Alert.alert("Error al iniciar sesión 😟", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Iniciar sesión</Text>

      {/* Nombre de usuario */}
      <Controller
        control={control}
        rules={{
          required: 'El nombre de usuario es obligatorio',
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Nombre de usuario"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
        name="username"
      />
      {errors.username && <Text style={styles.errorText}>{errors.username.message}</Text>}

      {/* Contraseña */}
      <Controller
        control={control}
        rules={{
          required: 'La contraseña es obligatoria',
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            secureTextEntry
          />
        )}
        name="password"
      />
      {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

      {/* Se elimina el mensaje de sesión ingresada ya que se usa Alert */}

      {/* Botón de inicio de sesión */}
      <Button
        title={isLoading ? 'Cargando...' : 'Iniciar sesión'}
        // Se llama a handleSubmit sin argumentos, ya que los datos del formulario 
        // ya no se usan en la petición (se usan los datos estáticos).
        onPress={handleSubmit(onSubmit)} 
        disabled={isLoading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingLeft: 10,
    width: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
  },
  successMessage: {
    color: 'green',
    fontSize: 16,
    marginBottom: 10,
  },
});