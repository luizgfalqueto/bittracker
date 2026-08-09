# Bittracker

<img src="img/home.jpg" alt="Tela Inicial" width="300" />

## 🚀 Sobre o Projeto
O Bittracker é um aplicativo mobile desenvolvido para acompanhar a cotação do Bitcoin em tempo real. Com ele, você pode monitorar o preço atual, visualizar o histórico de variações e analisar gráficos de desempenho em diferentes períodos.

## ✨ Funcionalidades
- **Cotação em Tempo Real:** Acompanhe o valor atual do Bitcoin.
- **Filtros de Período:** Selecione o intervalo de tempo para análise (7D, 15D, 1M, 3M, 6M).
- **Gráficos Interativos:** Visualização gráfica da evolução dos preços.
- **Histórico de Cotações:** Lista detalhada com o histórico de preços.

## 🛠 Tecnologias e Ferramentas (Stack)
- **Framework:** React Native / Expo
- **Linguagem:** TypeScript
- **Gerenciamento de Estado:** React Hooks (`useState`, `useEffect`)
- **Networking:** Axios (integração com CoinGecko API)
- **Gráficos:** `react-native-chart-kit` e `react-native-svg`
- **Arquitetura:** Clean Architecture (Repository Pattern, separação de camadas `domain`, `data`, `features`)

## ⚙️ Como rodar o projeto

### Pré-requisitos
Certifique-se de ter instalado em sua máquina:
- Node.js (versão LTS recomendada)
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)
- Xcode (para rodar no iOS) ou Android Studio (para rodar no Android)

### Instalação
1. Clone este repositório:
   ```bash
   git clone <url-do-repositorio>
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd bittracker
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

### Execução
Para iniciar o servidor de desenvolvimento:
```bash
npm start
```
Para rodar no simulador iOS:
```bash
npm run ios
```
Para rodar no emulador Android:
```bash
npm run android
```
