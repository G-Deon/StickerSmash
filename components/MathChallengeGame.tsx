import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  View,
  Platform,
  Keyboard,
} from 'react-native';

import { Button } from '@/components/Button';
import { QuestionCard } from '@/components/QuestionCard';
import { Timer } from '@/components/Timer';
import { useMathChallengeStore } from '@/store/mathChallengeStore';

interface MathChallengeGameProps {
  onGameEnd: () => void;
  onGameCancel: () => void;
}

export const MathChallengeGame = ({ onGameEnd, onGameCancel }: MathChallengeGameProps) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{
    message: string;
    isCorrect: boolean;
  } | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [timerTrigger, setTimerTrigger] = useState(0);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  const inputRef = useRef<TextInput>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const {
    currentQuestion,
    currentQuestionIndex,
    currentScore,
    isGameCompleted,
    timeRemaining,
    setTimeRemaining,
    submitAnswer,
    nextQuestion,
    resetGame,
  } = useMathChallengeStore();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(Math.max(0, timeRemaining - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, setTimeRemaining]);

  useEffect(() => {
    if (timeRemaining === 0 && !isAnswered) {
      setFeedback({
        message: 'Tempo esgotado!',
        isCorrect: false,
      });
      setIsAnswered(true);
    }
  }, [timeRemaining, isAnswered]);

  useEffect(() => {
    if (!isAnswered) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [currentQuestion, isAnswered]);

  useEffect(() => {
    // Adicionamos um ouvinte nativo para rolagem assim que o teclado terminar de abrir
    const keyboardShowEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const keyboardHideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(keyboardShowEvent, () => {
      setKeyboardVisible(true);
      setTimeout(() => {
        // Força uma rolagem específica (cerca de 250px para baixo)
        // Isso vai jogar o input bem para cima no Android.
        scrollViewRef.current?.scrollTo({ y: 250, animated: true });
      }, 150);
    });

    const hideSubscription = Keyboard.addListener(keyboardHideEvent, () => {
      setKeyboardVisible(false);
      // Retorna a página ao topo suavemente e remove o gap
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    if (isGameCompleted) {
      onGameEnd();
    }
  }, [isGameCompleted, onGameEnd]);

  if (!currentQuestion) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-xl font-semibold text-gray-800">Carregando...</Text>
      </View>
    );
  }

  const handleSubmitAnswer = () => {
    if (isAnswered) {
      setUserAnswer('');
      setFeedback(null);
      setIsAnswered(false);
      setQuestionStartTime(Date.now());
      setTimerTrigger((prev) => prev + 1);
      nextQuestion();
    } else {
      if (!userAnswer.trim()) {
        Alert.alert('Atenção', 'Por favor, digite uma resposta!');
        return;
      }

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
          ? `Correto! Resposta: ${currentQuestion.correctAnswer}`
          : `Incorreto! Resposta correta: ${currentQuestion.correctAnswer}`,
        isCorrect,
      });
      setIsAnswered(true);
    }
  };

  const progressPercentage = ((currentQuestionIndex + 1) / 10) * 100;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
      className="bg-white">
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: isKeyboardVisible ? 400 : 40 }}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true} // Ajuda extra para iOS
        className="px-6 py-6"
        showsVerticalScrollIndicator={false}>
        <View className="mb-4 flex-row items-center justify-between">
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

        <View className="mb-4 items-center">
          <Timer
            key={timerTrigger}
            timeRemaining={timeRemaining}
            onTimeEnd={() => {
              if (!isAnswered) {
                const timeTaken = 30;
                submitAnswer(0, timeTaken);
                setFeedback({
                  message: 'Tempo esgotado!',
                  isCorrect: false,
                });
                setIsAnswered(true);
              }
            }}
          />
        </View>

        <View className="mb-4">
          <QuestionCard question={currentQuestion} />
        </View>

        <View className="mb-4">
          <TextInput
            ref={inputRef}
            editable={!isAnswered}
            keyboardType="decimal-pad"
            autoFocus={true}
            placeholder="Sua resposta"
            value={userAnswer}
            onChangeText={setUserAnswer}
            className="rounded-xl border-2 border-gray-300 px-4 py-3 text-base text-gray-800"
            placeholderTextColor="#999"
          />
        </View>

        {feedback && (
          <View
            className={`mb-6 rounded-xl px-4 py-4 ${feedback.isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
            <Text
              className={`text-base font-semibold ${feedback.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {feedback.message}
            </Text>
          </View>
        )}

        <View className="gap-3">
          {currentQuestionIndex < 9 && (
            <Button
              title={isAnswered ? 'Próxima Questão' : 'Confirmar Resposta'}
              onPress={handleSubmitAnswer}
              className={isAnswered ? 'bg-green-500' : 'bg-blue-500'}
            />
          )}
          {currentQuestionIndex === 9 && !isAnswered && (
            <Button
              title="Confirmar Resposta"
              onPress={handleSubmitAnswer}
              className="bg-blue-500"
            />
          )}
          {isAnswered && currentQuestionIndex === 9 && (
            <Button
              title="Finalizar e Ver Resultados"
              onPress={nextQuestion}
              className="bg-indigo-600"
            />
          )}
        </View>
        <View className="mt-4 gap-3">
          <Button
            title="Desistir"
            onPress={() => {
              resetGame();
              onGameCancel();
            }}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
