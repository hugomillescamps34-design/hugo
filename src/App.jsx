import React, { useState, useEffect } from 'react';
import { useGameState } from './hooks/useGameState';
import TabBar from './components/TabBar';
import OnboardingScreen from './screens/OnboardingScreen';
import DashboardScreen from './screens/DashboardScreen';
import LevelMapScreen from './screens/LevelMapScreen';
import TrainingScreen from './screens/TrainingScreen';
import TestModeScreen from './screens/TestModeScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';

const SCREENS_WITH_TAB = ['dashboard', 'map', 'profile', 'settings'];

export default function App() {
  const gameState = useGameState();
  const { user, progress, history, settings, createUser, addXP, loseHeart, recordSession, completeModule, unlockBadge, updateSettings, resetProgress } = gameState;

  const [screen, setScreen] = useState(() => user ? 'dashboard' : 'onboarding');

  useEffect(() => {
    if (!user && screen !== 'onboarding') setScreen('onboarding');
    if (user && screen === 'onboarding') setScreen('dashboard');
  }, [user]);

  const navigate = (to) => setScreen(to);

  const handleOnboardingComplete = (pseudo, score, total) => {
    createUser(pseudo, score, total);
    setScreen('dashboard');
  };

  const handleSessionEnd = (sessionData) => {
    recordSession(sessionData);
    setScreen('dashboard');
  };

  const showTabBar = SCREENS_WITH_TAB.includes(screen) && !!user;

  return (
    <div style={{ background: '#0F1B2D', minHeight: '100dvh' }}>
      {screen === 'onboarding' && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}

      {screen === 'dashboard' && user && (
        <DashboardScreen
          user={user}
          progress={progress}
          settings={settings}
          history={history}
          onNavigate={navigate}
        />
      )}

      {screen === 'map' && user && (
        <LevelMapScreen
          progress={progress}
          onNavigate={navigate}
        />
      )}

      {screen === 'training' && user && (
        <TrainingScreen
          user={user}
          progress={progress}
          settings={settings}
          onSessionEnd={handleSessionEnd}
          onNavigate={navigate}
          addXP={addXP}
          loseHeart={loseHeart}
          recordSession={recordSession}
        />
      )}

      {screen === 'testMode' && user && (
        <TestModeScreen
          onNavigate={navigate}
          addXP={addXP}
          recordSession={recordSession}
        />
      )}

      {screen === 'profile' && user && (
        <ProfileScreen
          user={user}
          progress={progress}
          history={history}
        />
      )}

      {screen === 'settings' && user && (
        <SettingsScreen
          settings={settings}
          updateSettings={updateSettings}
          resetProgress={resetProgress}
          user={user}
        />
      )}

      {showTabBar && (
        <TabBar
          current={screen}
          onNavigate={(to) => {
            if (to === 'training') navigate('training');
            else navigate(to);
          }}
        />
      )}
    </div>
  );
}
