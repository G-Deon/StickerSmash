import { create } from 'zustand';

export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: number;
  num1: number;
  num2: number;
  operation: Operation;
  correctAnswer: number;
}

export interface Answer {
  questionId: number;
  userAnswer: number;
  isCorrect: boolean;
  timeTaken: number;
}

export interface GameStats {
  totalScore: number;
  correctAnswers: number;
  totalQuestions: number;
  timeSpent: number;
  performanceRating: 'Excelente' | 'Muito Bom' | 'Bom' | 'Regular' | 'Precisa Melhorar';
  averageTime: number;
}

export interface MathChallengeState {
  // Game settings
  selectedOperations: Operation[];
  selectedDifficulty: Difficulty | null;

  // Game state
  currentQuestion: Question | null;
  currentQuestionIndex: number;
  questions: Question[];
  answers: Answer[];

  // Game control
  isGameActive: boolean;
  isGameCompleted: boolean;
  timeRemaining: number;

  // Score and stats
  currentScore: number;
  finalStats: GameStats | null;

  // Actions
  setSelectedOperations: (operations: Operation[]) => void;
  setSelectedDifficulty: (difficulty: Difficulty) => void;
  initializeGame: () => void;
  generateQuestions: () => void;
  nextQuestion: () => void;
  submitAnswer: (answer: number, timeTaken: number) => void;
  setTimeRemaining: (time: number) => void;
  calculateFinalStats: () => void;
  resetGame: () => void;
  getPerformanceRating: (percentage: number) => GameStats['performanceRating'];
}

const getDifficultyRange = (difficulty: Difficulty): [number, number] => {
  switch (difficulty) {
    case 'easy':
      return [1, 10];
    case 'medium':
      return [1, 50];
    case 'hard':
      return [1, 100];
  }
};

const generateRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const calculateAnswer = (num1: number, num2: number, operation: Operation): number => {
  switch (operation) {
    case 'addition':
      return num1 + num2;
    case 'subtraction':
      return num1 - num2;
    case 'multiplication':
      return num1 * num2;
    case 'division':
      return Math.round((num1 / num2) * 100) / 100; // Round to 2 decimal places
  }
};

const calculateScore = (difficulty: Difficulty, isCorrect: boolean, timeTaken: number): number => {
  if (!isCorrect) return 0;

  const basePoints = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 25 : 50;

  // Speed bonus: 30 seconds - time taken (in seconds)
  const speedBonus = Math.max(0, Math.floor((30 - timeTaken) * 2));

  return basePoints + speedBonus;
};

export const useMathChallengeStore = create<MathChallengeState>((set, get) => ({
  selectedOperations: [],
  selectedDifficulty: null,
  currentQuestion: null,
  currentQuestionIndex: 0,
  questions: [],
  answers: [],
  isGameActive: false,
  isGameCompleted: false,
  timeRemaining: 30,
  currentScore: 0,
  finalStats: null,

  setSelectedOperations: (operations) => set({ selectedOperations: operations }),

  setSelectedDifficulty: (difficulty) => set({ selectedDifficulty: difficulty }),

  generateQuestions: () => {
    const { selectedOperations, selectedDifficulty } = get();
    if (!selectedDifficulty || selectedOperations.length === 0) return;

    const [min, max] = getDifficultyRange(selectedDifficulty);
    const newQuestions: Question[] = [];

    for (let i = 0; i < 10; i++) {
      const operation = selectedOperations[Math.floor(Math.random() * selectedOperations.length)];
      let num1 = generateRandomNumber(min, max);
      let num2 = generateRandomNumber(min, max);

      // For division, ensure num1 > num2 to avoid decimals
      if (operation === 'division' && num1 < num2) {
        [num1, num2] = [num2, num1];
      }

      const correctAnswer = calculateAnswer(num1, num2, operation);

      newQuestions.push({
        id: i + 1,
        num1,
        num2,
        operation,
        correctAnswer,
      });
    }

    set({
      questions: newQuestions,
      currentQuestion: newQuestions[0],
      currentQuestionIndex: 0,
    });
  },

  initializeGame: () => {
    const state = get();
    state.generateQuestions();
    set({
      isGameActive: true,
      isGameCompleted: false,
      currentScore: 0,
      answers: [],
      timeRemaining: 30,
    });
  },

  submitAnswer: (answer, timeTaken) => {
    const { currentQuestion, currentScore } = get();
    if (!currentQuestion) return;

    const isCorrect = Math.abs(answer - currentQuestion.correctAnswer) < 0.01;
    const points = calculateScore(get().selectedDifficulty!, isCorrect, timeTaken);

    set((state) => ({
      answers: [
        ...state.answers,
        {
          questionId: currentQuestion.id,
          userAnswer: answer,
          isCorrect,
          timeTaken,
        },
      ],
      currentScore: currentScore + points,
    }));
  },

  nextQuestion: () => {
    const { currentQuestionIndex, questions } = get();
    const nextIndex = currentQuestionIndex + 1;

    if (nextIndex < questions.length) {
      set({
        currentQuestionIndex: nextIndex,
        currentQuestion: questions[nextIndex],
        timeRemaining: 30,
      });
    } else {
      set({ isGameActive: false, isGameCompleted: true });
      get().calculateFinalStats();
    }
  },

  setTimeRemaining: (time) => set({ timeRemaining: time }),

  getPerformanceRating: (percentage: number): GameStats['performanceRating'] => {
    if (percentage >= 90) return 'Excelente';
    if (percentage >= 80) return 'Muito Bom';
    if (percentage >= 70) return 'Bom';
    if (percentage >= 50) return 'Regular';
    return 'Precisa Melhorar';
  },

  calculateFinalStats: () => {
    const { answers, currentScore } = get();
    const correctAnswers = answers.filter((a) => a.isCorrect).length;
    const totalQuestions = answers.length;
    const timeSpent = answers.reduce((sum, a) => sum + a.timeTaken, 0);
    const averageTime = totalQuestions > 0 ? timeSpent / totalQuestions : 0;
    const percentage = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;

    const stats: GameStats = {
      totalScore: currentScore,
      correctAnswers,
      totalQuestions,
      timeSpent,
      performanceRating: get().getPerformanceRating(percentage),
      averageTime,
    };

    set({ finalStats: stats });
  },

  resetGame: () =>
    set({
      selectedOperations: [],
      selectedDifficulty: null,
      currentQuestion: null,
      currentQuestionIndex: 0,
      questions: [],
      answers: [],
      isGameActive: false,
      isGameCompleted: false,
      timeRemaining: 30,
      currentScore: 0,
      finalStats: null,
    }),
}));
