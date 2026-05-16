import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

const Ejercicio3 = () => {
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [key, setKey] = useState(0);

  // IMAGEN DE ALTA RESOLUCION QUE TARDA VARIOS SEGUNDOS EN CARGAR
  const imagenUrl = 'https://preview.redd.it/a-collection-of-16k-not-8k-finaly-images-i-took-also-remade-v0-dbdzq492wh591.jpg?width=1080&crop=smart&auto=webp&s=f5b6414be30916a964ae5de9bf46d8abe4a0b3a0';

  const recargar = () => {
    setCargando(true);
    setError(false);
    setKey(prev => prev + 1);
  };
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <View style={styles.imageWrapper}>
            {/* indicador circular */}
            {cargando && !error && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#9C27B0" />
                <Text style={styles.loadingText}>Cargando imagen...</Text>
              </View>
            )}
            {error && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Error al cargar la imagen</Text>
                <Text style={styles.errorSubtext}>Verifica tu conexion</Text>
                <TouchableOpacity style={styles.retryButton} onPress={recargar}>
                  <Text style={styles.retryText}>Reintentar</Text>
                </TouchableOpacity>
              </View>
            )}
            <Image
              key={key}
              source={{ uri: imagenUrl }}
              style={[styles.image, (cargando || error) && { opacity: 0 }]}
              onLoadStart={() => {
                setCargando(true);
                setError(false);
              }}
              onLoadEnd={() => {
                setCargando(false);
                setError(false);
              }}
              onError={() => {
                setCargando(false);
                setError(true);
              }}
              resizeMode="cover"
            />
          </View>
        </View>
        <Text style={styles.title}>IMAGEN DE INTERNET</Text>
        <Text style={styles.status}>
          {cargando && 'Cargando...'}
          {error && 'Error'}
          {!cargando && !error && 'Imagen cargada'}
        </Text>
        <TouchableOpacity style={styles.button} onPress={recargar}>
          <Text style={styles.buttonText}>Recargar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  imageContainer: {
    width: 350,
    height: 350,
    borderWidth: 3,
    borderColor: '#9C27B0',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#e0e0e0',
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    zIndex: 1,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#9C27B0',
  },
  errorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffebee',
    zIndex: 1,
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    fontWeight: 'bold',
  },
  errorSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
  retryButton: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#9C27B0',
    borderRadius: 20,
  },
  retryText: {
    color: 'white',
    fontSize: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#9C27B0',
    marginTop: 30,
    textAlign: 'center',
  },
  status: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#9C27B0',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoContainer: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#E8EAF6',
    borderRadius: 12,
    width: '100%',
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#3949AB',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 11,
    color: '#555',
    marginVertical: 3,
  },
});
export default Ejercicio3;