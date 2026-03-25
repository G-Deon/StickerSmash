import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

interface TimerProps {
  timeRemaining: number;
  onTimeEnd: () => void;
}

export const Timer = ({ timeRemaining, onTimeEnd }: TimerProps) => {
  const [displayTime, setDisplayTime] = useState(timeRemaining);

  useEffect(() => {
    setDisplayTime(timeRemaining);

    if (timeRemaining === 0) {
      onTimeEnd();
    }
  }, [timeRemaining, onTimeEnd]);

  // Determine color based on time remaining
  const isLow = displayTime <= 10;
  const isCritical = displayTime <= 5;

  const textColor = isCritical ? 'text-red-600' : isLow ? 'text-orange-500' : 'text-green-600';

  const bgColor = isCritical ? 'bg-red-100' : isLow ? 'bg-orange-100' : 'bg-green-100';

  return (
    <View className={`items-center justify-center rounded-full p-4 ${bgColor}`}>
      <Text className={`text-4xl font-bold ${textColor}`}>{displayTime}s</Text>
    </View>
  );
};
