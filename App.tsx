/**
 * ESP32 React Native App
 * Screens: Splash -> WiFi Setup -> Main Control
 */

import React, {useState} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import SplashScreen from './src/SplashScreen';
import WifiSetupScreen from './src/WifiSetupScreen';
import MainScreen from './src/MainScreen';

type Screen = 'splash' | 'wifiSetup' | 'main';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');

  const handleSplashFinish = () => {
    setCurrentScreen('wifiSetup');
  };

  const handleWifiSetupComplete = () => {
    setCurrentScreen('main');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onFinish={handleSplashFinish} />;
      case 'wifiSetup':
        return <WifiSetupScreen onSetupComplete={handleWifiSetupComplete} />;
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
