import { Text } from "react-native";
import { styles } from "./ErrorMessageStyles";

type ErrorMessageProps = {
    text: string;
    type: "error";
}

export function ErrorMessage({ text, type = "error" }: ErrorMessageProps) {
    if(!text) return null
    if(type !== "error") return null


  return (
    <Text style={styles.text}>{text}</Text>
  );
}