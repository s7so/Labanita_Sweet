import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import OnboardingScreen from './onboarding';

const IndexScreen = () => {
  const router = useRouter();

  // This is the entry point of the app
  // We redirect to onboarding screen
  return <OnboardingScreen />;
};

export default IndexScreen;
