<div align="center">
  <a href="#">
      <img src="https://avatars.githubusercontent.com/u/6749606?v=4&size=64" width="100" height="100"/>
  </a>

 
  <h1 align="center">🦇 Desafio Bat-Sinal</h1>
  
  


  <p align="center">
    Aplicativo desenvolvido em React Native (Expo).
    O app simula o acionamento do Bat-Sinal, exibindo inicialmente a logo e um botão.
    Ao clicar no botão, abre-se um formulário para preenchimento de dados pessoais.

  </p>
</div>

## Pré-visualização

<div align="center">
  <a href="#">
      <img src="./assets/images/tela-1.png" width="200" alt="preview" />
  </a>
    <a href="#">
      <img src="./assets/images/tela-2.png" width="200" alt="preview" />
  </a>
</div>

## 📱 Funcionalidades
- Tela inicial
    - [x] Exibe a logo do Bat-Sinal;
    - [x] Possui um botão que abre o formulário;

- Formulário
    - [x] Campos para Nome, Telefone, Localização e Observações;
    - [x] Validação de formulário (nome obrigatório, telefone formatado);
    - [x] Botão para fechar o formulário e retornar à tela inicial;


## Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

-   [React Native](https://reactnative.dev/)
-   [Expo](https://docs.expo.dev/)

## 🛠️ Decisões Técnicas

- Gerenciamento de estado: useState para alternar entre a tela inicial e o formulário.
- Organização do código:
    - [x] components/ → Componentes reutilizáveis (Botão, Formulário, Mensagens de erro, etc).
    - [x] helpers/ → Funções utilitárias (ex: máscara de telefone).
    - [x] screens/ → Telas principais (ex: Home).
    - [x] services/ → Lógica de validação e regras de negócio.
    - [x] Estilização: StyleSheet nativo do React Native, separado em arquivos *.Styles.tsx para cada componente.

## 📐 Fluxo Técnico

- Home.tsx

    - [x] Exibe logo e botão (BatButton).

    - [x] Controla estado showForm → alterna entre logo+botão e formulário.

- BatForm

    - [x] Renderiza inputs controlados.

    - [x] Aplica validações vindas de services/formValidation.ts.

    - [x] Possui botão de fechamento (BatButtonCloseForm).

- Helpers

    - [x] maskPhone.ts → aplica máscara de telefone.

    - Validações

    - [x] Implementadas em formValidation.ts (ex: nome obrigatório, telefone válido).

## 📂 Estrutura de Pastas

src/
 ├── components/
 │   ├── BatButton/
 │   ├── BatButtonCloseForm/
 │   ├── BatForm/
 │   ├── ErrorMessage/
 │   ├── Header/
 │   └── TextMessage/
 ├── helpers/
 │   └── maskPhone.ts
 ├── screens/
 │   └── Home/
 └── services/
     └── formValidation.ts



## Como construir

Você precisará ter o [Node.js](https://nodejs.org) instalado no seu computador para construir este aplicativo.

```bash
git clone https://github.com/fabynho/react-native-bat-pass-generator.git
$ cd react-native-bat-pass-generator
$ npm install
$ npm run start
```

## Uso

🔧  Execute o script

```bash
$ npm run start
```

Inicia o aplicativo em modo de desenvolvimento.<br/>

## Autor

| [<img src="https://avatars.githubusercontent.com/u/6749606?v=4&size=64"><br><sub>Fabio Santos</sub>](https://github.com/fabynho) |
| :---------------------------------------------------------------------------------------------------------------------------------------: |
|                                                                                   |