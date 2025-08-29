import React from 'react';
import { Pressable, Text } from 'react-native';
import { styles } from './BatButtonStyles';

type BatButtonProps = {
  onPress: () => void
}

export function BatButton({ onPress }: BatButtonProps) {
  return (
    <Pressable style={styles.button}>
        <Text
            style={styles.text}
            onPress={onPress}
         >
            Ativar Bat Sinal
        </Text>
    </Pressable>
  );
}