
import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';

import { styles } from './theme/app.theme';
import { InputField } from './components/InputField';
export const Pantalla2 = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState('');

  const dividir = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      Alert.alert('ingrese valores que sean validos');
      return;
    }

    if (a === 0 && b === 0) {
      setResultado('indeterminacion');
    } else if (b === 0) {
      setResultado('NO EXISTE DIVISIÓN PARA CERO, Intente de nuevoo');
    } else {
      setResultado((a / b).toString());
    }
  };

  return (
    <View style={styles.container}>
      <InputField value={num1} onChange={setNum1} placeholder="Número 1" />
      <InputField value={num2} onChange={setNum2} placeholder="Número 2" />
      <View style={styles.buttonContainer}>
        <Button title="Dividir" onPress={dividir} />
      </View>
      <Text style={styles.result}>Resultado: {resultado}</Text>
    </View>
  );
};


