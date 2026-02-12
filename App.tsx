/**
 * ESP32 React Native App
 * Flow: Splash -> Control Panel (Direct control via ESP32 Hotspot)
 */

import React, {useState} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import SplashScreen from './src/SplashScreen';
import MainScreen from './src/MainScreen';

type Screen = 'splash' | 'main';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');

  const handleSplashFinish = () => {
    setCurrentScreen('main');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onFinish={handleSplashFinish} />;
      case 'main':
        return <MainScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      {renderScreen()}
    </SafeAreaProvider>
  );
}

export default App;
