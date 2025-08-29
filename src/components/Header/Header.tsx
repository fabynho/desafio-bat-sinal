import React from 'react';
import { styles } from './HeaderStyles';
import { Text, View } from 'react-native';

export function Header() {
  return (
    <View style={styles.container}>
        <Text style={styles.text}>Envie o Bat Sinal!</Text>
       
         
    </View>
  );
}