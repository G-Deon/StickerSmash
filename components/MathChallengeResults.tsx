import { ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { useMathChallengeStore } from '@/store/mathChallengeStore';

interface MathChallengeResultsProps {
  onPlayAgain: () => void;
}

export const MathChallengeResults = ({ onPlayAgain }: MathChallengeResultsProps) => {
  const { finalStats, resetGame } = useMathChallengeStore();

  if (!finalStats) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-xl font-semibold text-gray-800">Carregando resultados...</Text>
      </View>
    );
  }

  const percentage = (finalStats.correctAnswers / finalStats.totalQuestions) * 100;

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'Excelente':
        return 'text-yellow-500';
      case 'Muito Bom':
        return 'text-green-600';
      case 'Bom':
        return 'text-blue-600';
      case 'Regular':
        return 'text-orange-500';
      default:
        return 'text-red-600';
    }
  };

  const getRatingEmoji = (rating: string) => {
    switch (rating) {
      case 'Excelente':
        return '🏆';
      case 'Muito Bom':
        return '🌟';
      case 'Bom':
        return '👏';
      case 'Regular':
        return '💪';
      default:
        return '🎯';
    }
  };

  const handlePlayAgain = () => {
    resetGame();
    onPlayAgain();
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-8">
        {/* Title */}
        <Text className="mb-2 text-center text-3xl font-bold text-blue-600">Parabéns! 🎉</Text>
        <Text className="mb-8 text-center text-base text-gray-600">
          Você completou o Desafio Matemático
        </Text>

        {/* Performance Rating Card */}
        <View className="mb-6 items-center rounded-2xl bg-gradient-to-br from-indigo-100 to-blue-100 px-6 py-8">
          <Text className="mb-2 text-5xl">{getRatingEmoji(finalStats.performanceRating)}</Text>
          <Text className={`text-3xl font-bold ${getRatingColor(finalStats.performanceRating)}`}>
            {finalStats.performanceRating}
          </Text>
          <Text className="mt-2 text-center text-sm text-gray-600">
            Você acertou {percentage.toFixed(1)}% das questões
          </Text>
        </View>

        {/* Main Stats */}
        <View className="mb-6 gap-4">
          {/* Score */}
          <View className="flex-row items-center rounded-xl bg-blue-50 px-4 py-4">
            <Text className="text-3xl">⭐</Text>
            <View className="ml-4 flex-1">
              <Text className="text-sm text-gray-600">Pontuação Total</Text>
              <Text className="text-2xl font-bold text-blue-600">
                {finalStats.totalScore} pontos
              </Text>
            </View>
          </View>

          {/* Correct Answers */}
          <View className="flex-row items-center rounded-xl bg-green-50 px-4 py-4">
            <Text className="text-3xl">✅</Text>
            <View className="ml-4 flex-1">
              <Text className="text-sm text-gray-600">Acertos</Text>
              <Text className="text-2xl font-bold text-green-600">
                {finalStats.correctAnswers} de {finalStats.totalQuestions}
              </Text>
            </View>
          </View>

          {/* Average Time */}
          <View className="flex-row items-center rounded-xl bg-orange-50 px-4 py-4">
            <Text className="text-3xl">⏱️</Text>
            <View className="ml-4 flex-1">
              <Text className="text-sm text-gray-600">Tempo Médio</Text>
              <Text className="text-2xl font-bold text-orange-600">
                {finalStats.averageTime.toFixed(1)}s
              </Text>
            </View>
          </View>

          {/* Total Time */}
          <View className="flex-row items-center rounded-xl bg-purple-50 px-4 py-4">
            <Text className="text-3xl">⌛</Text>
            <View className="ml-4 flex-1">
              <Text className="text-sm text-gray-600">Tempo Total</Text>
              <Text className="text-2xl font-bold text-purple-600">
                {finalStats.timeSpent.toFixed(1)}s
              </Text>
            </View>
          </View>
        </View>

        {/* Tips Card */}
        <View className="mb-8 rounded-lg bg-blue-100 px-4 py-4">
          <Text className="mb-2 font-semibold text-blue-900">💡 Dicas para Melhorar:</Text>
          <View className="gap-1">
            {percentage < 70 && (
              <Text className="text-xs text-blue-800">
                • Pratique mais com o nível anterior para consolidar{' '}
              </Text>
            )}
            {finalStats.averageTime > 20 && (
              <Text className="text-xs text-blue-800">
                • Tente responder mais rápido - você tem tempo!
              </Text>
            )}
            {percentage >= 80 && (
              <Text className="text-xs text-blue-800">
                • Parabéns! Tente um nível de dificuldade maior!
              </Text>
            )}
            <Text className="text-xs text-blue-800">
              • A prática leva à perfeição - jogue novamente para melhorar
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View className="gap-3">
          <Button title="Jogar Novamente 🎮" onPress={handlePlayAgain} />
          <Button
            title="Voltar para Home"
            onPress={() => {
              resetGame();
              // Navigate back will be handled by parent
            }}
            className="bg-gray-400"
          />
        </View>
      </View>
    </ScrollView>
  );
};
