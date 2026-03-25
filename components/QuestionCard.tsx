import { Text, View } from 'react-native';

import { type Operation, type Question } from '@/store/mathChallengeStore';

interface QuestionCardProps {
  question: Question;
  onOperationDisplay?: () => string;
}

const getOperationSymbol = (operation: Operation): string => {
  switch (operation) {
    case 'addition':
      return '+';
    case 'subtraction':
      return '−';
    case 'multiplication':
      return '×';
    case 'division':
      return '÷';
  }
};

export const QuestionCard = ({ question }: QuestionCardProps) => {
  return (
    <View className="items-center justify-center rounded-2xl bg-blue-50 px-8 py-12">
      <Text className="mb-4 text-lg font-semibold text-gray-600">Questão {question.id} de 10</Text>
      <View className="flex flex-row items-center justify-center gap-4">
        <Text className="text-5xl font-bold text-blue-600">{question.num1}</Text>
        <Text className="text-5xl font-bold text-gray-600">
          {getOperationSymbol(question.operation)}
        </Text>
        <Text className="text-5xl font-bold text-blue-600">{question.num2}</Text>
      </View>
      <Text className="mt-6 text-2xl font-bold text-gray-800">= ?</Text>
    </View>
  );
};
