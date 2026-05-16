import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
const { width } = Dimensions.get('window');
const Ejercicio1 = () => {
  const [indice, setIndice] = useState(0);

  const tiposFit = ['cover', 'contain', 'stretch'];
  const nombres = ['cover', 'contain', 'stretch'];
  const descripcion = [
    'La imagen llena todo el contenedor y puede recortarse.',
    'La imagen se muestra completa sin recortarse.',
    'La imagen se estira para llenar el espacio.',
  ];

  const cambiarFit = () => {
    setIndice((indice + 1) % tiposFit.length);
  };
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/images.jpg')}
            style={styles.image}
            resizeMode={tiposFit[indice]}
          />
        </View>

        <Text style={styles.title}>resizeMode: {nombres[indice]}</Text>
        <Text style={styles.description}>{descripcion[indice]}</Text>

        <TouchableOpacity style={styles.button} onPress={cambiarFit}>
          <Text style={styles.buttonText}>Cambiar BoxFit</Text>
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
    width: 200,
    height: 200,
    borderWidth: 3,
    borderColor: '#2196F3',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e0e0e0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginTop: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
export default Ejercicio1;