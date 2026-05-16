import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
const Ejercicio2 = () => {
  const [mostrarLocal, setMostrarLocal] = useState(true);

  const intercambiarImagen = () => {
    setMostrarLocal(!mostrarLocal);
  };
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image
            source={
              mostrarLocal
                ? require('../assets/images.jpg')
                : { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCcTdjl0_v1cuAoemYus_4F2NvC85LAundlQ&s' }
            }
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.title}>
          {mostrarLocal ? 'IMAGEN LOCAL' : 'IMAGEN DE INTERNET'}
        </Text>
        <TouchableOpacity style={styles.button} onPress={intercambiarImagen}>
          <Text style={styles.buttonText}>Intercambiar Imagen</Text>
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
    width: 300,
    height: 300,
    borderWidth: 3,
    borderColor: '#4CAF50',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#e0e0e0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginTop: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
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
});

export default Ejercicio2;