<div align="center">
  <a href="#">
    <img src="https://avatars.githubusercontent.com/u/6749606?v=4&size=64" width="100" height="100"/>
  </a>
  <h1 align="center">🦇 Desafio Bat-Sinal</h1>
  <p align="center">
    <strong>Projeto desenvolvido como parte do desafio da plataforma DIO.me</strong><br>
    Interface mobile interativa para acionamento do famoso Bat-Sinal do Batman.<br>
    Desenvolvido em React Native com Expo, oferece uma experiência responsiva e intuitiva<br>
    para simular chamadas de emergência ao Cavaleiro das Trevas.
  </p>
  <p align="center">
    <em>🎯 Objetivo: Criar uma interface mobile completa e funcional para o acionamento<br>
    do Bat-Sinal, combinando design atrativo com funcionalidades práticas.</em>
  </p>
</div>
🎯 Sobre o Desafio
Este projeto foi desenvolvido como parte de um desafio técnico da plataforma DIO.me, com o objetivo de criar uma interface mobile completa para acionamento do Bat-Sinal usando React Native.
Proposta do Desafio
Desenvolver um aplicativo mobile interativo e responsivo que simule o famoso sistema de chamada de emergência do Batman, combinando:

Design atrativo inspirado no universo do Cavaleiro das Trevas
Funcionalidades práticas para coleta de informações de emergência
Experiência de usuário fluida e intuitiva
Código bem estruturado seguindo boas práticas de desenvolvimento

Resultado Alcançado
✅ Interface mobile completa e funcional
✅ Sistema de formulário com validações robustas
✅ Design responsivo e tema personalizado
✅ Arquitetura organizada e escalável
✅ Experiência de usuário otimizada

---

## 📱 Capturas de Tela

<div align="center">
  <img src="./assets/images/tela-1.png" width="200" alt="Tela inicial com logo e botão" />
  <img src="./assets/images/tela-2.png" width="200" alt="Formulário de cadastro" />

</div>

*Tela 1: Interface inicial com logo do Batman | Tela 2: Formulário de emergência*

<div align="center">
  <img src="./assets/images/Erro-validacao-1.png" width="200" alt="Erro na validação dos campos do formulario" />
  <img src="./assets/images/validacao-suceeso.png" width="200" alt="Formulário Enviado com sucesso" />
</div>

*Formulário com mensagens de erro | Formulário Validado com sucesso*

---

## ✨ Funcionalidades

### 🏠 **Tela Inicial**
- [x] Exibe a logo do Bat-Sinal
- [x] Botão de acionamento que abre o formulário
- [x] Interface responsiva e intuitiva

### 📝 **Formulário de Emergência**
- [x] Campos para Nome, Telefone, Localização e Observações
- [x] Validação em tempo real (campos obrigatórios: Nome, Telefone, Localização e Observações)
- [x] Máscara automática para telefone
- [x] Botão para fechar formulário e retornar à tela inicial
- [x] Mensagens de erro personalizadas e de sucesso

---

## 🚀 Tecnologias

Este projeto foi desenvolvido utilizando as seguintes tecnologias:

- **[React Native](https://reactnative.dev/)** - Framework para desenvolvimento mobile
- **[Expo](https://docs.expo.dev/)** - Plataforma para desenvolvimento React Native
- **TypeScript** - Superset JavaScript com tipagem estática
- **React Hooks** - Para gerenciamento de estado

---

## 🏗️ Arquitetura e Decisões Técnicas

### **Gerenciamento de Estado**
- Utilização do `useState` para controle de exibição entre tela inicial e formulário
- Estado local para dados do formulário e validações

### **Organização do Código**
- **Componentização**: Componentes reutilizáveis e modulares
- **Separação de responsabilidades**: Lógica, validação e apresentação separadas
- **Tipagem**: TypeScript para maior segurança e manutenibilidade

### **Padrões de Desenvolvimento**
- Clean Code com nomes descritivos
- Funções puras para validações
- Componentes funcionais com hooks

---

## 📂 Estrutura do Projeto

```
desafio-bat-sinal/
├── 📁 assets/                      # Recursos da aplicação
├── 📁 node_modules/                # Dependências do projeto
├── 📁 src/
│   ├── 🧩 components/              # Componentes reutilizáveis
│   │   ├── BatButton/              # Botão principal do Bat-Sinal
│   │   │   ├── BatButton.tsx
│   │   │   └── BatButtonStyles.tsx
│   │   ├── BatButtonCloseForm/     # Botão para fechar formulário
│   │   │   ├── BatButtonCloseForm.tsx
│   │   │   └── BatButtonCloseFormStyles.tsx
│   │   ├── BatForm/                # Formulário principal
│   │   │   ├── BatForm.tsx
│   │   │   └── BatFormStyles.tsx
│   │   ├── ErrorMessage/           # Componente de mensagens de erro
│   │   │   ├── ErrorMessage.tsx
│   │   │   └── ErrorMessageStyles.tsx
│   │   ├── Header/                 # Cabeçalho da aplicação
│   │   │   ├── Header.tsx
│   │   │   └── HeaderStyles.tsx
│   │   └── TextMessage/            # Mensagens de texto
│   │       ├── TextMessage.tsx
│   │       └── TextMessageStyles.tsx
│   ├── 🛠️ helpers/                  # Funções utilitárias
│   │   └── maskPhone.ts            # Máscara para formatação de telefone
│   ├── 📱 screens/                  # Telas da aplicação
│   │   └── Home/                   # Tela principal
│   │       ├── Home.tsx
│   │       └── Styles.tsx
│   └── 🔧 services/                 # Lógica de negócio e validações
│       └── formValidation.ts       # Regras de validação do formulário
├── 📄 .gitignore                   # Arquivos ignorados pelo Git
├── 📄 app.json                     # Configurações do aplicativo
├── 📄 App.tsx                      # Componente raiz da aplicação
├── 📄 declarations.d.ts            # Declarações de tipos TypeScript
├── 📄 index.ts                     # Arquivo de entrada
└── 📄 package.json                 # Dependências e scripts
```

---

## 🎯 Fluxo da Aplicação

### **1. Tela Inicial (Home.tsx)**
- Renderiza logo do Batman e botão de acionamento
- Controla estado `showForm` para alternar entre telas
- Gerencia a transição entre componentes

### **2. Formulário (BatForm)**
- Renderiza inputs controlados com validação
- Aplica máscaras de formatação em tempo real
- Integra validações do `services/formValidation.ts`
- Possui botão de fechamento para retorno

### **3. Componentes Auxiliares**

- **BatButtonForm**: Botão específico para ações do formulário
- **BatButtonCloseForm**: Botão para fechar o formulário
- **ErrorMessage**: Componente para exibição de mensagens de erro
- **Header**: Cabeçalho da aplicação
- **TextMessage**: Componente para mensagens de texto

### **4. Validações e Helpers**
- **formValidation.ts**: Implementa regras de negócio (campos obrigatórios: Nome, Telefone, Localização e Observações)
- **maskPhone.ts**: Aplica formatação automática no campo telefone

---

## 🛠️ Como Executar

### **Pré-requisitos**
Certifique-se de ter instalado:
- [Node.js](https://nodejs.org) (versão 16 ou superior)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### **Instalação e Execução**

```bash
# Clone o repositório
git clone https://github.com/fabynho/desafio-bat-sinal.git

# Acesse a pasta do projeto
cd desafio-bat-sinal

# Instale as dependências
npm install

# Inicie o projeto
npm run start
```

### **Executando no Dispositivo**
Após executar `npm run start`:
1. Escaneie o QR Code com o app **Expo Go** (Android/iOS)
2. Ou utilize um emulador Android/iOS
3. O app será carregado automaticamente

---

## 📋 Scripts Disponíveis

- `npm run start` - Inicia o servidor de desenvolvimento
- `npm run android` - Executa no emulador Android
- `npm run ios` - Executa no simulador iOS
- `npm run web` - Executa no navegador

---



## 👨‍💻 Autor

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/fabynho">
        <img src="https://avatars.githubusercontent.com/u/6749606?v=4&size=64" width="100px;" alt="Fabio Santos"/>
        <br />
        <sub><b>Fabio Santos</b></sub>
      </a>
      <br />
      <a href="https://github.com/fabynho" title="GitHub">💻</a>
    </td>
  </tr>
</table>

---

<div align="center">
  <p>Feito com ❤️ e muito ☕</p>
  
  **[⬆ Voltar ao topo](#-desafio-bat-sinal)**
</div>