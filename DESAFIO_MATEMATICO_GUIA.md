# 🎮 Desafio Matemático - Guia de Uso

## 📋 Visão Geral

O app completo de **Desafio Matemático** foi implementado com todas as funcionalidades solicitadas no projeto Expo React Native com TypeScript.

## 🚀 Funcionalidades Implementadas

### ✅ Operações Matemáticas

- ➕ **Adição**
- ➖ **Subtração**
- ✖️ **Multiplicação**
- ÷ **Divisão**

### ✅ Níveis de Dificuldade

- 🟢 **Fácil**: Números de 1 a 10
- 🟡 **Médio**: Números de 1 a 50
- 🔴 **Difícil**: Números de 1 a 100

### ✅ Sistema de Jogo

- **10 Questões** por partida
- **30 Segundos** por questão com timer visual
- **Validação** de entrada (apenas números aceitos)
- **Feedback Imediato** (✅ Correto / ❌ Incorreto)
- **Barra de Progresso** mostrando questão atual

### ✅ Sistema de Pontuação

- **Pontos Base**: Fácil (10), Médio (25), Difícil (50)
- **Bônus de Velocidade**: `(30 - tempoGasto) × 2` segundos restantes
- **Total**: Base points + Speed bonus (apenas se resposta correta)

### ✅ Estatísticas Finais

- 📊 **Classificação de Performance**:
  - 🏆 **Excelente** (≥90%)
  - 🌟 **Muito Bom** (80-89%)
  - 👏 **Bom** (70-79%)
  - 💪 **Regular** (50-69%)
  - 🎯 **Precisa Melhorar** (<50%)
- Total de acertos/questões
- Tempo médio por questão
- Tempo total da partida
- Dicas personalizadas para melhorar

## 🎯 Como Usar

### 1. **Acessar o Jogo**

- Abra o app
- Toque no menu drawer (canto superior esquerdo)
- Selecione "Desafio Matemático" ou toque no ícone 🧮

### 2. **Selecionar Configurações**

- Escolha pelo menos 1 operação matemática
- Escolha 1 nível de dificuldade
- Toque em "Iniciar Jogo 🎮"

### 3. **Jogar**

- Leia a questão matemática
- Veja o timer (30 segundos)
- Digite a resposta
- Toque "Confirmar Resposta"
- Veja feedback imediato
- Toque "Próxima Questão" para continuar

### 4. **Opções Durante o Jogo**

- 📌 **Confirmar Resposta**: Submeter sua resposta
- ⏭️ **Pular Questão**: Pular sem responder (0 pontos)
- ⏱️ **Timer**: Muda de cor quando tempo está acabando
  - 🟢 Verde: tempo de sobra
  - 🟡 Laranja: faltam 5-10 segundos
  - 🔴 Vermelho: menos de 5 segundos

### 5. **Ver Resultados**

- Após 10 questões, automaticamente vai para resultados
- Veja sua classificação com emoji e cor
- Veja estatísticas detalhadas
- Receba dicas personalizadas
- Toque "Jogar Novamente" para nova partida

## 🧮 Exemplos de Cálculo de Pontos

**Exemplo 1: Fácil - Resposta Correta em 10 segundos**

- Base: 10 pontos
- Speed Bonus: (30 - 10) × 2 = 40 pontos
- **Total: 50 pontos**

**Exemplo 2: Médio - Resposta Correta em 25 segundos**

- Base: 25 pontos
- Speed Bonus: (30 - 25) × 2 = 10 pontos
- **Total: 35 pontos**

**Exemplo 3: Difícil - Resposta Incorreta**

- Base: 50 pontos
- Resposta incorreta: **Total: 0 pontos**

## 📁 Estrutura de Arquivos

```
app/
├── (drawer)/
│   ├── desafio-matematico.tsx      ← Rota principal do jogo
│   └── _layout.tsx                 ← Drawer com nova opção

components/
├── Timer.tsx                        ← Timer com mudança de cor
├── QuestionCard.tsx                 ← Exibe a questão
├── MathChallengeHome.tsx           ← Tela inicial de configuração
├── MathChallengeGame.tsx           ← Tela do jogo
└── MathChallengeResults.tsx        ← Tela de resultados

store/
└── mathChallengeStore.ts           ← Zustand state management
```

## 🛠️ Stack Técnico

- **React Native** 0.81.5
- **Expo** 54.0.0 com Expo Router
- **TypeScript** 5.9.2
- **Zustand** 4.5.1 (State Management)
- **Tailwind CSS** 3.4.0 com NativeWind
- **React Navigation** (Drawer + Tabs)

## ✨ Recursos Técnicos

- ✅ **Validação de Entry**: Apenas números (com parseFloat)
- ✅ **Timer Dinâmico**: Contagem regressiva com intervalo
- ✅ **Geração Aleatória**: Questões diferentes a cada partida
- ✅ **Dígitos Decimais**: Divisão arredondada a 2 casas decimais
- ✅ **State Persistence**: Zustand para gerenciar estado do jogo
- ✅ **Responsive Design**: Adapta a qualquer tamanho de tela
- ✅ **Indicadores Visuais**: Cores, emojis e animações

## 🎨 Visual & UX

- **Color Coding**: Verde (bom), laranja (aviso), vermelho (crítico)
- **Emojis**: Para melhor compreensão visual
- **Feedback Imediato**: Resposta correta/incorreta aparece logo
- **Barra de Progresso**: Mostra quantas questões completou
- **Dicas Personalizadas**: Com base na performance do usuário

## 📝 Notas Importantes

- Divisão: Resultado é arredondado a 2 casas decimais para comparação
- Timer: Se acabar o tempo, a questão é automaticamente pulada
- Validação: Respostas não numéricas são rejeitadas com alerta
- Performance Rating: Baseada no percentual de acerto
- Bônus de Velocidade: Contribui significativamente na pontuação

---

**Desenvolvido com ❤️ para aprendizado de Matemática! 🎓**
