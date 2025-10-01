import React, { useState } from 'react';
import { Text, TextInput, Button, View, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';

export default function App() {
  const { control, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [sessionMessage, setSessionMessage] = useState('');

  const onSubmit = data => {
    setIsLoading(true);
    // Simula una validación de login
    setTimeout(() => {
      setIsLoading(false);
      if (data.username === 'admin' && data.password === '1234') {
        setSessionMessage('Sesión ingresada');
      } else {
        setSessionMessage('');
      }
    }, 2000);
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

      {/* Mensaje de sesión ingresada */}
      {sessionMessage !== '' && (
        <Text style={styles.successMessage}>{sessionMessage}</Text>
      )}

      {/* Botón de inicio de sesión */}
      <Button
        title={isLoading ? 'Cargando...' : 'Iniciar sesión'}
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
