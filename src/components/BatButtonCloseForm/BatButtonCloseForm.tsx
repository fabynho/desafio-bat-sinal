import React from "react";
import { Pressable, Text } from "react-native";
import { styles } from "./BatButtonCloseFormStyles";

type BatButtonCloseFormProps = {
  title: string;       
  onPress: () => void; 
};

export function BatButtonCloseForm({ title, onPress }: BatButtonCloseFormProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}
