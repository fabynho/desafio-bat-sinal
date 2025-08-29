import React from 'react';
import { styles } from './TextMessageStyles';
import { Text, View } from 'react-native';

type TextMessageProps = {
    text: string;
    type?: "success" | "error";
}

export function TextMessage({ text, type }: TextMessageProps) {
    if(!text) return null

    const containerStyle = [
      styles.container,
      type === "success" && styles.success,
      type === "error" && styles.error,
  ];

  return (
    <View style={containerStyle}>
        <Text style={styles.text}>{text}</Text>
    </View>
  );
}