import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { Button } from '@/components/Button';
import { QuestionCard } from '@/components/QuestionCard';
import { Timer } from '@/components/Timer';
import { useMathChallengeStore } from '@/store/mathChallengeStore';

interface MathChallengeGameProps {
  onGameEnd: () => void;
}

export const MathChallengeGame = ({ onGameEnd }: MathChallengeGameProps) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{
    message: string;
    isCorrect: boolean;
  } | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [timerTrigger, setTimerTrigger] = useState(0);

  const inputRef = useRef<TextInput>(null);

  const {
    currentQuestion,
    currentQuestionIndex,
    currentScore,
    timeRemaining,
    setTimeRemaining,
    submitAnswer,
    nextQuestion,
  } = useMathChallengeStore();

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(Math.max(0, timeRemaining - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, setTimeRemaining]);

  // Handle time end
  useEffect(() => {
    if (timeRemaining === 0 && !isAnswered) {
      setFeedback({
        message: '⏱️ Tempo esgotado!',
        isCorrect: false,
      });
      setIsAnswered(true);
    }
  }, [timeRemaining, isAnswered]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, [currentQuestion]);

  if (!currentQuestion) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-xl font-semibold text-gray-800">Carregando...</Text>
      </View>
    );
  }

  const handleSubmitAnswer = () => {
    if (!userAnswer.trim()) {
      Alert.alert('Atenção', 'Por favor, digite uma resposta!');
      return;
    }

    if (isAnswered) {
      // Move to next question
      setUserAnswer('');
      setFeedback(null);
      setIsAnswered(false);
      setQuestionStartTime(Date.now());
      setTimerTrigger((prev) => prev + 1);
      nextQuestion();
    } else {
      // Submit answer
      const answer = parseFloat(userAnswer);
      if (isNaN(answer)) {
        Alert.alert('Atenção', 'Digite um número válido!');
        return;
      }

      const timeTaken = (Date.now() - questionStartTime) / 1000;
      const isCorrect = Math.abs(answer - currentQuestion.correctAnswer) < 0.01;

      submitAnswer(answer, timeTaken);
      setFeedback({
        message: isCorrect
          ? `✅ Correto! Resposta: ${currentQuestion.correctAnswer}`
          : `❌ Incorreto! Resposta correta: ${currentQuestion.correctAnswer}`,
        isCorrect,
      });
      setIsAnswered(true);
    }
  };

  const handleSkip = () => {
    if (!isAnswered) {
      const timeTaken = 30; // Full time penalty
      submitAnswer(0, timeTaken);
      setFeedback({
        message: `⏭️ Pulado! Resposta correta: ${currentQuestion.correctAnswer}`,
        isCorrect: false,
      });
      setIsAnswered(true);
    }
  };

  const progressPercentage = ((currentQuestionIndex + 1) / 10) * 100;

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-white">
      <ScrollView className="flex-1 px-6 py-6">
        {/* Header: Score and Progress */}
        <View className="mb-6 flex-row items-center justify-between">
          <View>
            <Text className="text-sm text-gray-600">Pontuação</Text>
            <Text className="text-2xl font-bold text-blue-600">{currentScore} pts</Text>
          </View>
          <View className="flex-1 items-center">
            <Text className="mb-2 text-xs text-gray-600">
              Questão {currentQuestionIndex + 1} de 10
            </Text>
            <View className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <View className="h-full bg-blue-500" style={{ width: `${progressPercentage}%` }} />
            </View>
          </View>
        </View>

        {/* Timer */}
        <View className="mb-6 items-center">
          <Timer
            key={timerTrigger}
            timeRemaining={timeRemaining}
            onTimeEnd={() => {
              if (!isAnswered) {
                const timeTaken = 30;
                submitAnswer(0, timeTaken);
                setFeedback({
                  message: '⏱️ Tempo esgotado!',
                  isCorrect: false,
                });
                setIsAnswered(true);
              }
            }}
          />
        </View>

        {/* Question Card */}
        <View className="mb-8">
          <QuestionCard question={currentQuestion} />
        </View>

        {/* Answer Input */}
        <View className="mb-6">
          <Text className="mb-2 text-sm font-semibold text-gray-800">Sua Resposta:</Text>
          <TextInput
            ref={inputRef}
            editable={!isAnswered}
            keyboardType="decimal-pad"
            placeholder="Digite o resultado..."
            value={userAnswer}
            onChangeText={setUserAnswer}
            className="rounded-xl border-2 border-gray-300 px-4 py-3 text-base text-gray-800"
            placeholderTextColor="#999"
          />
        </View>

        {/* Feedback */}
        {feedback && (
          <View
            className={`mb-6 rounded-xl px-4 py-4 ${feedback.isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
            <Text
              className={`text-base font-semibold ${feedback.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {feedback.message}
            </Text>
          </View>
        )}

        {/* Buttons */}
        <View className="gap-3">
          <Button
            title={isAnswered ? 'Próxima Questão →' : 'Confirmar Resposta'}
            onPress={handleSubmitAnswer}
            className={isAnswered ? 'bg-green-500' : 'bg-blue-500'}
          />
          {!isAnswered && (
            <TouchableOpacity
              onPress={handleSkip}
              className="items-center justify-center rounded-lg border-2 border-orange-500 py-3">
              <Text className="font-semibold text-orange-500">Pular Questão</Text>
            </TouchableOpacity>
          )}
          {isAnswered && currentQuestionIndex === 9 && (
            <Button
              title="Finalizar e Ver Resultados"
              onPress={onGameEnd}
              className="bg-indigo-600"
            />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
