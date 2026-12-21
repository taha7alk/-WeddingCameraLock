import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, SafeAreaView, Alert, TouchableOpacity } from 'react-native';
import { useCameraStore } from '../store/cameraStore';
import CameraLockService from '../services/CameraLockService';
import CameraInterceptionService from '../services/CameraInterceptionService';
import QRScanner from '../components/QRScanner';

export default function HomeScreen() {
  const { isLocked, isInside, guestId, entryTime } = useCameraStore();
  const [appStarted, setAppStarted] = useState(false);

  useEffect(() => {
    setAppStarted(true);
  }, []);

  const handleQRScanSuccess = async (data: string) => {
    const { isInside: currentlyInside } = useCameraStore.getState();

    if (!currentlyInside) {
      // Entering: Block camera access
      await CameraInterceptionService.blockCameraApp();
    } else {
      // Exiting: Allow camera access
      await CameraInterceptionService.unblockCameraApp();
    }
  };

  const handleEmergencyUnlock = () => {
    Alert.alert(
      'Emergency Unlock',
      'Are you sure? This will unlock the camera without scanning exit QR code.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unlock',
          style: 'destructive',
          onPress: async () => {
            CameraLockService.resetState();
            await CameraInterceptionService.unblockCameraApp();
            Alert.alert('Success', 'Camera unlocked');
          },
        },
      ]
    );
  };

  const getStatusColor = () => {
    if (isLocked) return '#ff4444';
    return '#44ff44';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wedding Camera Lock</Text>
        <Text style={styles.subtitle}>Protect Guest Privacy</Text>
      </View>

      <View style={styles.scannerContainer}>
        {appStarted && <QRScanner onScanSuccess={handleQRScanSuccess} />}
      </View>

      <View style={[styles.statusContainer, { borderColor: getStatusColor() }]}>
        <View style={styles.statusIndicator}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
          <Text style={styles.statusLabel}>
            {isLocked ? '🔒 CAMERA LOCKED' : '🔓 CAMERA UNLOCKED'}
          </Text>
        </View>

        {isInside && (
          <View style={styles.guestInfo}>
            <Text style={styles.infoLabel}>Guest ID: {guestId}</Text>
            {entryTime && (
              <Text style={styles.infoLabel}>
                Entered: {new Date(entryTime).toLocaleTimeString()}
              </Text>
            )}
          </View>
        )}

        {!isInside && (
          <Text style={styles.readyText}>Ready to scan entry QR code</Text>
        )}
      </View>

      {isInside && (
        <TouchableOpacity
          style={styles.emergencyButton}
          onPress={handleEmergencyUnlock}
        >
          <Text style={styles.emergencyButtonText}>⚠️ Emergency Unlock</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#262626',
    borderBottomWidth: 1,
    borderBottomColor: '#404040',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    marginTop: 4,
  },
  scannerContainer: {
    flex: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  statusContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#262626',
    borderRadius: 12,
    borderWidth: 2,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  guestInfo: {
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 4,
  },
  readyText: {
    fontSize: 14,
    color: '#44ff44',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  emergencyButton: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#ff4444',
    borderRadius: 8,
    alignItems: 'center',
  },
  emergencyButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
});

