import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';

export default function Tablas() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Función para obtener los registros desde el backend.
  const fetchRecords = async () => {
    try {
      // Reemplaza la URL con la ruta correcta de tu API backend
      const response = await fetch('http://<tu_backend_url>/api/registro'); // Aquí solo se hace un GET
      const data = await response.json();
      setRecords(data); // Establece los registros obtenidos en el estado
    } catch (error) {
      console.error('Error al obtener los registros:', error);
    } finally {
      setIsLoading(false); // Se desactiva el cargando una vez que se completó la solicitud
    }
  };

  // Cargar los registros al montar el componente
  useEffect(() => {
    fetchRecords(); // Solo hace GET al cargar el componente
  }, []);

  // Si estamos cargando, mostrar un indicador de carga
  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando registros...</Text>
      </View>
    );
  }

  // Función para renderizar cada fila de la tabla
  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.id}</Text>  {/* Ajusta según las columnas que deseas mostrar */}
      <Text style={styles.cell}>{item.name}</Text> {/* Asegúrate de que estas columnas existan en tu respuesta de la API */}
      <Text style={styles.cell}>{item.email}</Text> {/* Ajusta con los datos de tu tabla */}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Registros de la Base de Datos</Text>

      {/* Tabla de registros */}
      <View style={styles.table}>
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>ID</Text>
          <Text style={styles.headerCell}>Nombre</Text>
          <Text style={styles.headerCell}>Correo</Text> {/* Ajusta las cabeceras según los datos */}
        </View>

        {/* Lista de registros */}
        <FlatList
          data={records}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}  // Asegúrate de que cada registro tenga un 'id' único
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  table: {
    width: '100%',
    marginTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f4f4f4',
    padding: 10,
  },
  headerCell: {
    fontWeight: 'bold',
    fontSize: 16,
    width: '30%',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  cell: {
    fontSize: 14,
    width: '30%',
    textAlign: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
