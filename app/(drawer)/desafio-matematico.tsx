import { useState } from 'react';
import { Stack } from 'expo-router';
import { View } from 'react-native';

import { Container } from '@/components/Container';
import { MathChallengeGame } from '@/components/MathChallengeGame';
import { MathChallengeHome } from '@/components/MathChallengeHome';
import { MathChallengeResults } from '@/components/MathChallengeResults';

type GameState = 'home' | 'playing' | 'results';

export default function DesafioMatematico() {
  const [gameState, setGameState] = useState<GameState>('home');

  const handleStartGame = () => {
    setGameState('playing');
  };

  const handleGameEnd = () => {
    setGameState('results');
  };

  const handlePlayAgain = () => {
    setGameState('home');
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Desafio Matemático' }} />
      <Container>
        <View className="flex-1">
          {gameState === 'home' && <MathChallengeHome onStartGame={handleStartGame} />}
          {gameState === 'playing' && (
            <MathChallengeGame onGameEnd={handleGameEnd} onGameCancel={handlePlayAgain} />
          )}
          {gameState === 'results' && <MathChallengeResults onPlayAgain={handlePlayAgain} />}
        </View>
      </Container>
    </>
  );
}
