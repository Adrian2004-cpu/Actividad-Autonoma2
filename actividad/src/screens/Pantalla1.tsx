import React from 'react';
import { View, Text, Image, Pressable, TouchableOpacity } from 'react-native';
import { styles, colors } from './theme/app.theme';

const Pantalla1 = ({ navigation }: any) => {
  return (
    <View style={styles.containerCentered}>
      <Text style={styles.title}>DIVICIONES</Text>

      <TouchableOpacity style={styles.buttonContainer} onPress={() => navigation.navigate('Pantalla2')}>
  <Text style={styles.buttonText}>Acceder</Text>
</TouchableOpacity>
    </View>
  );
};

export default Pantalla1;
