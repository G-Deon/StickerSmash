import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { Button } from '@/components/Button';
import { type Difficulty, type Operation, useMathChallengeStore } from '@/store/mathChallengeStore';

interface MathChallengeHomeProps {
  onStartGame: () => void;
}

const OPERATIONS: { id: Operation; label: string; emoji: string }[] = [
  { id: 'addition', label: 'Adição', emoji: '➕' },
  { id: 'subtraction', label: 'Subtração', emoji: '➖' },
  { id: 'multiplication', label: 'Multiplicação', emoji: '✖️' },
  { id: 'division', label: 'Divisão', emoji: '÷' },
];

const DIFFICULTIES: { id: Difficulty; label: string; range: string }[] = [
  { id: 'easy', label: 'Fácil', range: '(1-10)' },
  { id: 'medium', label: 'Médio', range: '(1-50)' },
  { id: 'hard', label: 'Difícil', range: '(1-100)' },
];

export const MathChallengeHome = ({ onStartGame }: MathChallengeHomeProps) => {
  const [selectedOps, setSelectedOps] = useState<Operation[]>([]);
  const [selectedDiff, setSelectedDiff] = useState<Difficulty | null>(null);
  const { setSelectedOperations, setSelectedDifficulty, initializeGame } = useMathChallengeStore();

  const toggleOperation = (op: Operation) => {
    setSelectedOps((prev) => (prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op]));
  };

  const handleStartGame = () => {
    if (selectedOps.length === 0 || !selectedDiff) {
      alert('Por favor, selecione pelo menos uma operação e um nível de dificuldade!');
      return;
    }

    setSelectedOperations(selectedOps);
    setSelectedDifficulty(selectedDiff);
    initializeGame();
    onStartGame();
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-8">
        {/* Title */}
        <Text className="mb-2 text-3xl font-bold text-blue-600">Desafio Matemático</Text>
        <Text className="mb-8 text-base text-gray-600">
          Selecione as operações e o nível de dificuldade
        </Text>

        {/* Operations Section */}
        <View className="mb-8">
          <Text className="mb-4 text-lg font-semibold text-gray-800">Operações Matemáticas</Text>
          <View className="gap-3">
            {OPERATIONS.map((op) => (
              <TouchableOpacity
                key={op.id}
                onPress={() => toggleOperation(op.id)}
                className={`flex-row items-center rounded-xl border-2 px-4 py-4 ${
                  selectedOps.includes(op.id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 bg-white'
                }`}>
                <Text className="mr-3 text-2xl">{op.emoji}</Text>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-gray-800">{op.label}</Text>
                </View>
                <View
                  className={`h-6 w-6 rounded-full border-2 ${
                    selectedOps.includes(op.id) ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                  }`}>
                  {selectedOps.includes(op.id) && (
                    <View className="h-full w-full items-center justify-center">
                      <Text className="font-bold text-white">✓</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Difficulty Section */}
        <View className="mb-8">
          <Text className="mb-4 text-lg font-semibold text-gray-800">Nível de Dificuldade</Text>
          <View className="gap-3">
            {DIFFICULTIES.map((diff) => (
              <TouchableOpacity
                key={diff.id}
                onPress={() => setSelectedDiff(diff.id)}
                className={`flex-row items-center rounded-xl border-2 px-4 py-4 ${
                  selectedDiff === diff.id
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-300 bg-white'
                }`}>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-gray-800">{diff.label}</Text>
                  <Text className="text-sm text-gray-500">{diff.range}</Text>
                </View>
                <View
                  className={`h-6 w-6 rounded-full border-2 ${
                    selectedDiff === diff.id ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                  }`}>
                  {selectedDiff === diff.id && (
                    <View className="h-full w-full items-center justify-center">
                      <Text className="font-bold text-white">✓</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info Box */}
        <View className="mb-8 rounded-lg bg-blue-100 px-4 py-4">
          <Text className="text-sm font-semibold text-blue-900">ℹ️ Como Funciona:</Text>
          <Text className="mt-2 text-xs leading-5 text-blue-800">
            • 10 questões por partida{'\n'}• 30 segundos por questão{'\n'}• Pontuação baseada na
            dificuldade + bônus de velocidade{'\n'}• Divisão: resultado arredondado a 2 casas
            decimais
          </Text>
        </View>

        {/* Start Button */}
        <Button title="Iniciar Jogo 🎮" onPress={handleStartGame} />
      </View>
    </ScrollView>
  );
};
