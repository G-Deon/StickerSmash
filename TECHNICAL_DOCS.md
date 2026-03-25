# 📚 Documentação Técnica - Desafio Matemático

## 📦 Arquivos Criados/Modificados

### Novos Arquivos

#### 1. **store/mathChallengeStore.ts** (250+ linhas)

**Purpose**: Gerenciar estado global do jogo usando Zustand

**Exports**:

```typescript
- type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division'
- type Difficulty = 'easy' | 'medium' | 'hard'
- interface Question
- interface Answer
- interface GameStats
- interface MathChallengeState
- useMathChallengeStore() // Hook Zustand
```

**Key Functions**:

- `generateQuestions()` - Cria 10 questões aleatórias
- `initializeGame()` - Inicia nova partida
- `submitAnswer()` - Processa resposta e calcula pontos
- `nextQuestion()` - Avança para próxima questão
- `calculateFinalStats()` - Computa estatísticas finais
- `getPerformanceRating()` - Classifica performance

**Lógica de Pontuação**:

```
Base Points: {easy: 10, medium: 25, hard: 50}
Speed Bonus: max(0, (30 - timeTaken) * 2)
Total: base + speedBonus (apenas se correto)
```

---

#### 2. **components/Timer.tsx** (40 linhas)

**Purpose**: Exibir timer visual com mudança de cor

**Props**:

```typescript
interface TimerProps {
  timeRemaining: number;
  onTimeEnd: () => void;
}
```

**Layout**:

- Componente circular com números grandes
- Verde: > 10s
- Laranja: 5-10s
- Vermelho: < 5s

---

#### 3. **components/QuestionCard.tsx** (45 linhas)

**Purpose**: Exibir operação matemática em formato legível

**Props**:

```typescript
interface QuestionCardProps {
  question: Question;
}
```

**Display**:

```
Questão X de 10
    12  +  5  = ?
```

**Operations Symbols**:

- Addition: `+`
- Subtraction: `−`
- Multiplication: `×`
- Division: `÷`

---

#### 4. **components/MathChallengeHome.tsx** (170 linhas)

**Purpose**: Tela inicial de seleção (configuração)

**Features**:

- Seleção múltipla de operações (checkboxes)
- Seleção única de dificuldade (radio buttons)
- Validação: mínimo 1 operação e 1 dificuldade
- Info box com explicação do jogo

**UI**:

- 4 botões de operações com emojis
- 3 botões de dificuldade com ranges
- Botão "Iniciar Jogo"

---

#### 5. **components/MathChallengeGame.tsx** (250+ linhas)

**Purpose**: Tela principal do jogo

**Features**:

- Input validado para números
- Timer com callback em 0s
- Feedback imediato após resposta
- Barra de progresso
- Botões: Confirmar, Próxima, Pular, Finalizar

**Logic Flow**:

1. Usuário digita resposta
2. Toca "Confirmar"
3. Compara com resposta correta
4. Mostra feedback
5. Toca "Próxima" para continuar

**State Management**:

```typescript
- userAnswer: string
- feedback: {message, isCorrect}
- isAnswered: boolean
- questionStartTime: number
- timerTrigger: number (para forçar reset do Timer)
```

---

#### 6. **components/MathChallengeResults.tsx** (170 linhas)

**Purpose**: Tela de resultados e estatísticas

**Displays**:

- Emoji de classificação (🏆, 🌟, 👏, 💪, 🎯)
- Pontuação total em destaque
- Card com: Acertos, Tempo médio, Tempo total
- Dicas personalizadas baseadas em performance
- Botões: Jogar Novamente, Voltar para Home

**Performance Ratings**:

- ≥90%: Excelente 🏆
- 80-89%: Muito Bom 🌟
- 70-79%: Bom 👏
- 50-69%: Regular 💪
- <50%: Precisa Melhorar 🎯

---

#### 7. **app/(drawer)/desafio-matematico.tsx** (45 linhas)

**Purpose**: Rota integrada do jogo

**State Machine**:

```
home → onStartGame → playing → onGameEnd → results
       ↓                                       ↓
       ←──── onPlayAgain ─────────────────────←
```

**Component Composition**:

```
desafio-matematico
├── MathChallengeHome (gameState === 'home')
├── MathChallengeGame (gameState === 'playing')
└── MathChallengeResults (gameState === 'results')
```

---

### Arquivos Modificados

#### **app/(drawer)/\_layout.tsx**

**Mudança**: Adicionado novo item no Drawer Navigator

```typescript
<Drawer.Screen
  name="desafio-matematico"
  options={{
    headerTitle: 'Desafio Matemático',
    drawerLabel: 'Desafio Matemático',
    drawerIcon: ({ size, color }) => (
      <MaterialIcons name="calculate" size={size} color={color} />
    ),
  }}
/>
```

---

## 🔄 Data Flow

### Game Initialization

```
User selects operations & difficulty
    ↓
setSelectedOperations() → store
setSelectedDifficulty() → store
    ↓
initializeGame()
    ├─ generateQuestions() → creates 10 random questions
    ├─ isGameActive = true
    ├─ timeRemaining = 30
    └─ currentScore = 0
```

### Answer Submission

```
User types answer → TextInput (validation)
    ↓
User submits → handleSubmitAnswer()
    ├─ Check if answered already
    ├─ Parse float (validate)
    ├─ Calculate time taken
    ├─ submitAnswer(answer, time) → store
    │   ├─ Compare with correctAnswer
    │   ├─ Calculate points
    │   └─ Add to answers[]
    ├─ Show feedback
    └─ Enable "Próxima Questão" button
```

### Game End

```
10 questões respondidas
    ↓
nextQuestion() detects last question
    ├─ isGameActive = false
    ├─ isGameCompleted = true
    └─ calculateFinalStats()
        ├─ Count correct answers
        ├─ Calculate average time
        ├─ Determine performance rating
        └─ Store in finalStats
```

---

## 🎨 Styling

**Framework**: Tailwind CSS + NativeWind

**Color Palette**:

- Primary: `blue-500` / `blue-600`
- Secondary: `indigo-500` / `indigo-600`
- Success: `green-600` / `green-100`
- Warning: `orange-500` / `orange-100`
- Danger: `red-600` / `red-100`

**Common Classes Used**:

- `rounded-xl` - Border radius
- `px-4 py-4` - Padding
- `flex-row / flex-col` - Layout
- `gap-3 / gap-4` - Spacing
- `bg-*-*/text-*-*` - Colors

---

## ✅ Testing Checklist

- [x] TypeScript compilation (no errors)
- [x] ESLint validation
- [x] Prettier formatting
- [x] Operations logic
- [x] Random question generation
- [x] Timer countdown
- [x] Score calculation
- [x] Validation of numeric input
- [x] Feedback rendering
- [x] Statistics calculation
- [x] Navigation between screens
- [x] State persistence across screens

---

## 🚀 Performance Considerations

1. **Component Re-renders**: Timer uses separate key to force re-mount
2. **State Management**: Zustand for global state (no unnecessary re-renders)
3. **Lazy Loading**: Questions generated on demand
4. **Memory**: Answers array cleared on reset

---

## 🔧 Utilities

### Helper Functions in Store

**getDifficultyRange(difficulty)**

- Converts difficulty level to number range
- Used in question generation

**generateRandomNumber(min, max)**

- Creates random integer in range
- Used for question num1 and num2

**calculateAnswer(num1, num2, operation)**

- Computes correct answer for verification
- Handles decimal rounding for division

**calculateScore(difficulty, isCorrect, timeTaken)**

- Computes points based on performance
- Implements bonus algorithm

---

## 📋 API Reference

### useMathChallengeStore()

#### State Properties

```typescript
selectedOperations: Operation[]
selectedDifficulty: Difficulty | null
currentQuestion: Question | null
currentQuestionIndex: number
questions: Question[]
answers: Answer[]
isGameActive: boolean
isGameCompleted: boolean
timeRemaining: number
currentScore: number
finalStats: GameStats | null
```

#### Actions

```typescript
setSelectedOperations(operations: Operation[])
setSelectedDifficulty(difficulty: Difficulty)
initializeGame()
generateQuestions()
nextQuestion()
submitAnswer(answer: number, timeTaken: number)
setTimeRemaining(time: number)
calculateFinalStats()
resetGame()
getPerformanceRating(percentage: number)
```

---

## 🐛 Known Limitations

1. **Division**: Results rounded to 2 decimal places
2. **Timer**: Resets to 30s on question change (no carryover)
3. **Skip**: Counts as wrong answer (0 points)
4. **Mobile**: Keyboard may cover input on small screens
5. **State**: Lost if app is closed (no persistence to disk)

---

## 🔮 Future Enhancements

- [ ] Leaderboard save/retrieve
- [ ] Difficulty progression (auto-adjust)
- [ ] Timed challenges (speedrun mode)
- [ ] Multiplayer support
- [ ] Custom question sets
- [ ] Sound effects & haptic feedback
- [ ] Dark theme support
- [ ] Offline mode with sync
- [ ] Achievement badges
- [ ] Weekly challenges

---

**Last Updated**: March 22, 2026
**Version**: 1.0.0
