import React, { useState } from "react";
import {
  Text,
  TextInput,
  View,
} from "react-native";
import { styles } from "./BatFormStyles";
import { BatButtonForm } from "../BatButtonForm/BatButtonForm";
import { TextMessage } from "../TextMessage/TextMessage";
import { validateForm, FormData, FieldErrors } from "../../services/formValidation";
import { BatButtonCloseForm } from "../BatButtonCloseForm/BatButtonCloseForm";
import { maskPhone } from "../../helpers/maskPhone";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { Header } from "../Header/Header";

type BatFormProps = {
  onClose: () => void
}
export function BatForm({onClose}: BatFormProps) {
    const [formData, setFormData] = useState<FormData>({
      nome: "",
      telefone: "",
      localizacao: "",
      observacoes: "",
  });

 
    const [feedback, setFeedback] = useState<{ text: string; type: "success" | "error" | undefined }>({
      text: "",
      type: undefined,
  });

    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

    function handleSubmit() {
      const result = validateForm(formData);
      setFeedback({ text: result.message, type: result.type });
      setFieldErrors(result.fieldErrors);

      if(result.type === "success"){
        setTimeout(() => {
          onClose();
        }, 1000);
      }
  }

      function handleFieldChange(fieldName: keyof FormData, value: string) {
      setFormData(prev => ({ ...prev, [fieldName]: value }));
      
      
      if (fieldErrors[fieldName]) {
        setFieldErrors(prev => ({ ...prev, [fieldName]: undefined }));
      }
    }
  

   return (
      <>
     
      <View style={styles.form}>
          <Header />
        <Text style={styles.label}>Nome:</Text>
        <TextInput 
          style={[
            styles.input,
            fieldErrors.nome ? styles.inputError : null,
            feedback.type === "success" ? styles.input : null
          ]} 
          placeholder="Digite seu nome" 
          value={formData.nome}
          onChangeText={(text) => handleFieldChange('nome', text)}
        />
        
        {fieldErrors.nome && (
          <ErrorMessage text={fieldErrors.nome} type="error"/>
        )}

        <Text style={styles.label}>Telefone:</Text>
        <TextInput
          style={[
            styles.input,
            fieldErrors.telefone ? styles.inputError : null,
            feedback.type === "success" ? styles.input : null
          ]}
          inputMode="numeric"
          placeholder="Digite seu Telefone" 
          maxLength={15}
          value={formData.telefone}
          keyboardType="numeric"
          onChangeText={(text) => handleFieldChange('telefone', maskPhone(text))}
        />
        
        {fieldErrors.telefone && (
          <ErrorMessage text={fieldErrors.telefone} type="error"/>
        )}

        <Text style={styles.label}>Localização:</Text>
        <TextInput
          style={[
            styles.input,
            fieldErrors.localizacao ? styles.inputError : null,
            feedback.type === "success" ? styles.input : null
          ]}
          placeholder="Digite sua Localização" 
          value={formData.localizacao}
          onChangeText={(text) => handleFieldChange('localizacao', text)}
        />
        
        {fieldErrors.localizacao && (
          <ErrorMessage text={fieldErrors.localizacao} type="error"/>
        )}

        <Text style={styles.label}>Observações:</Text>
        <TextInput
          style={[
            styles.input, 
            { height: 80, marginBottom: 10 },
            fieldErrors.observacoes ? styles.inputError : null,
            feedback.type === "success" ? styles.input : null
          ]}
          placeholder="Digite observações"
          multiline
          value={formData.observacoes}
          onChangeText={(text) => handleFieldChange('observacoes', text)}
        />
        
        {fieldErrors.observacoes && (
          <ErrorMessage text={fieldErrors.observacoes} type="error"/>
        )}

        <BatButtonForm title='Enviar' onPress={handleSubmit}/>
        <BatButtonCloseForm title='Cancelar' onPress={onClose} />

        {feedback.type === "success" && (
          <TextMessage text={feedback.text} type={feedback.type}/>
        )}
      </View>
      
      </>
    );
}
