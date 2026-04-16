# Guarulhos Tour App

## Descrição

Aplicativo mobile desenvolvido em React Native com o objetivo de apresentar pontos turísticos da cidade de Guarulhos.

O projeto foi desenvolvido com fins acadêmicos, com foco na construção de interfaces, componentização e navegação entre telas. A aplicação simula o comportamento de um aplicativo real, porém sem integração com backend ou serviços externos.

## Objetivo

O objetivo principal é permitir que o usuário visualize pontos turísticos da cidade e acesse detalhes sobre cada local, utilizando uma navegação simples e eficiente.

Além disso, o projeto busca consolidar conceitos fundamentais de desenvolvimento mobile com React Native.

## Funcionalidades

* Tela de login (mockup, sem autentação)
* Listagem de pontos turísticos
* Componente reutilizável para exibição dos locais
* Tela de detalhes com informações do ponto turístico
* Navegação entre telas utilizando Stack Navigation

## Observações

A tela de login é apenas um protótipo visual, não possuindo qualquer tipo de integração com backend.

O projeto não possui:

* Backend
* Banco de dados
* Sistema de autenticação
* Consumo de APIs externas

O foco está na interface, organização do código e navegação.

## Tecnologias Utilizadas

* React Native
* Expo
* React Navigation

### Bibliotecas principais

```id="libs"
@react-navigation/native
@react-navigation/native-stack
```

## Estrutura do Projeto

A organização do projeto foi feita de forma modular, separando responsabilidades em pastas específicas:

```id="estrutura"
assets/
 └── images/
      └── tourist_points/
           ├── bosque_maia.png
           ├── cantareira_caboclo_1.png
           ├── igreja_bonsucesso_1.png
           ├── lago_dos_patos_1.png
           └── zoologico_1.png

src/
 ├── components/
 │    └── TouristCard.js
 │
 ├── data/
 │    └── touristPoints.js
 │
 ├── screens/
 │    ├── HomeScreen.js
 │    └── DetailsScreen.js
 │
 └── styles/
      └── globalStyles.js

App.js
index.js
package.json
```

## Organização

* **components/**: componentes reutilizáveis da interface
* **data/**: dados estáticos utilizados no aplicativo
* **screens/**: telas principais da aplicação
* **styles/**: estilos globais
* **assets/**: imagens utilizadas no app

## Navegação e Rotas

A navegação do aplicativo foi implementada utilizando Stack Navigator, fornecido pelo React Navigation.

### Estrutura de Rotas

As rotas principais da aplicação são:

* **Home**: tela inicial com listagem de pontos turísticos
* **Details**: tela de detalhes do item selecionado

### Configuração

A navegação é centralizada no arquivo `App.js`:

```javascript id="nav"
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsSreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### Fluxo de Navegação

1. O usuário acessa a tela **Home**
2. Ao selecionar um ponto turístico, ocorre a navegação para **Details**
3. Os dados do item selecionado são enviados como parâmetro

Exemplo:

```javascript id="nav2"
navigation.navigate('Details', { item: touristPoint });
```

### Benefícios da Abordagem

* Separação clara entre telas
* Código organizado e escalável
* Controle de histórico de navegação
* Experiência semelhante a aplicações nativas

## Execução do Projeto

1. Instalar as dependências:

```bash id="run1"
npm install
```

2. Iniciar o projeto:

```bash id="run2"
npx expo start
```

3. Executar em dispositivo físico (Expo Go) ou emulador

## Possíveis Melhorias

* Implementação de backend
* Integração com banco de dados
* Sistema de autenticação funcional
* Consumo de APIs externas
* Integração com mapas e geolocalização
* Melhorias na interface e experiência do usuário
