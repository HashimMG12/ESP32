import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {
  connectMqtt,
  disconnectMqtt,
  sendOn,
  sendOff,
  onLedStateChange,
  onConnectionChange,
  onDeviceStatus,
} from './MqttService';

const MainScreen: React.FC = () => {
  const [isOn, setIsOn] = useState(false);
  const [mqttConnected, setMqttConnected] = useState(false);
  const [deviceOnline, setDeviceOnline] = useState(false);

  useEffect(() => {
    // Set up listeners
    onLedStateChange(state => {
      console.log('LED State:', state);
      setIsOn(state);
    });

    onConnectionChange(connected => {
      console.log('MQTT Connected:', connected);
      setMqttConnected(connected);
    });

    onDeviceStatus(online => {
      console.log('Device Online:', online);
      setDeviceOnline(online);
    });

    // Connect to MQTT
    connectMqtt();

    // Cleanup on unmount
    return () => {
      disconnectMqtt();
    };
  }, []);

  const handlePress = () => {
    if (isOn) {
      sendOff();
    } else {
      sendOn();
    }
  };

  return (
    <View style={styles.container}>
      {/* Status Bar */}
      <View style={styles.statusBar}>
        <View style={styles.statusItem}>
          <View
            style={[
              styles.statusDot,
              {backgroundColor: mqttConnected ? '#4CAF50' : '#f44336'},
            ]}
          />
          <Text style={styles.statusText}>
            MQTT: {mqttConnected ? 'Connected' : 'Disconnected'}
          </Text>
        </View>
        <View style={styles.statusItem}>
          <View
            style={[
              styles.statusDot,
              {backgroundColor: deviceOnline ? '#4CAF50' : '#f44336'},
            ]}
          />
          <Text style={styles.statusText}>
            ESP32: {deviceOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>Control Panel</Text>

      {/* ON/OFF Button */}
      <TouchableOpacity
        style={[styles.button, isOn ? styles.buttonOn : styles.buttonOff]}
        onPress={handlePress}
        activeOpacity={0.8}
        disabled={!mqttConnected}>
        <Text style={styles.buttonText}>{isOn ? 'ON' : 'OFF'}</Text>
      </TouchableOpacity>

      {/* Status Text */}
      <Text style={styles.ledStatusText}>
        LED Status: {isOn ? 'Active' : 'Inactive'}
      </Text>

      {/* Connection Warning */}
      {!mqttConnected && (
        <Text style={styles.warningText}>
          Connecting to MQTT server...
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  statusBar: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#a0a0a0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 60,
  },
  button: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonOn: {
    backgroundColor: '#4CAF50',
  },
  buttonOff: {
    backgroundColor: '#f44336',
  },
  buttonText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  ledStatusText: {
    fontSize: 18,
    color: '#a0a0a0',
    marginTop: 40,
  },
  warningText: {
    fontSize: 14,
    color: '#FFC107',
    marginTop: 20,
  },
});

export default MainScreen;
