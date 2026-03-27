import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { Button } from '@/components/Button';
import { type Difficulty, useMathChallengeStore } from '@/store/mathChallengeStore';

interface MathChallengeHomeProps {
  onStartGame: () => void;
}

const DIFFICULTIES: { id: Difficulty; label: string; range: string }[] = [
  { id: 'easy', label: 'Fácil', range: '(1-10)' },
  { id: 'medium', label: 'Médio', range: '(1-50)' },
  { id: 'hard', label: 'Difícil', range: '(1-100)' },
];

export const MathChallengeHome = ({ onStartGame }: MathChallengeHomeProps) => {
  const [selectedDiff, setSelectedDiff] = useState<Difficulty | null>(null);
  const { setSelectedDifficulty, initializeGame } = useMathChallengeStore();

  const handleStartGame = () => {
    if (!selectedDiff) {
      alert('Por favor, selecione um nível de dificuldade!');
      return;
    }

    setSelectedDifficulty(selectedDiff);
    initializeGame();
    onStartGame();
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-8">
        <Text className="mb-2 text-3xl font-bold text-blue-500">Desafio Matemático</Text>
        <Text className="mb-8 text-base text-gray-600">Selecione o nível de dificuldade</Text>

        <View className="mb-8">
          <Text className="mb-4 text-lg font-semibold text-gray-800">Nível de Dificuldade</Text>
          <View className="gap-3">
            {DIFFICULTIES.map((diff) => (
              <TouchableOpacity
                key={diff.id}
                onPress={() => setSelectedDiff(diff.id)}
                className={`flex-row items-center rounded-xl border-2 px-4 py-4 ${
                  selectedDiff === diff.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 bg-white'
                }`}>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-gray-800">{diff.label}</Text>
                  <Text className="text-sm text-gray-500">{diff.range}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Button title="Iniciar Jogo" onPress={handleStartGame} />
      </View>
    </ScrollView>
  );
};
