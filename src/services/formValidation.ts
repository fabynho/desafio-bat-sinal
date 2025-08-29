export type FormData = {
  nome: string;
  telefone: string;
  localizacao: string;
  observacoes: string;
};

export type FieldErrors = {
  nome?: string;
  telefone?: string;
  localizacao?: string;
  observacoes?: string;
};

export type ValidationResult = {
  valid: boolean;
  type: "success" | "error";
  message: string;
  fieldErrors: FieldErrors;
};

export function validateForm(data: FormData): ValidationResult {
  const fieldErrors: FieldErrors = {};
  if (!data.nome.trim()) {
    fieldErrors.nome = "O campo Nome é obrigatório.";
  }
  
  if (!data.telefone.trim()) {
    fieldErrors.telefone = "O campo Telefone é obrigatório.";
  }
  
  if (!data.localizacao.trim()) {
    fieldErrors.localizacao = "O campo Localização é obrigatório.";
  }
  
  if (!data.observacoes.trim()) {
    fieldErrors.observacoes = "O campo Observações é obrigatório.";
  }
  
  const hasErrors = Object.keys(fieldErrors).length > 0;
  
  if (hasErrors) {
    return {
      valid: false,
      type: "error",
      message: "Por favor, preencha todos os campos obrigatórios.",
      fieldErrors
    };
  }
  
  return {
    valid: true,
    type: "success",
    message: "Sinal Enviado com sucesso!",
    fieldErrors: {}
  };
}