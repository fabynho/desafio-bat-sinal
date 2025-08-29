import React from "react";
import { Pressable, Text } from "react-native";
import { styles } from "../BatButtonForm/BatButtonFormStyles";

type BatButtonFormProps = {
  title: string;       
  onPress: () => void; 
};

export function BatButtonForm({ title, onPress }: BatButtonFormProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}
