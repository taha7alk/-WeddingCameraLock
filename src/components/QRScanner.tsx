import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useCameraStore } from '../store/cameraStore';
import CameraLockService from '../services/CameraLockService';

interface QRScannerProps {
  onScanSuccess?: (data: string) => void;
}

export default function QRScanner({ onScanSuccess }: QRScannerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const { isLocked, isInside, guestId, entryTime } = useCameraStore();
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(false);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  useEffect(() => {
    if (cooldown) {
      const timer = setTimeout(() => setCooldown(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (cooldown) return;

    setCooldown(true);
    setScannedData(data);

    const result = CameraLockService.handleQRCodeScanned(data);

    if (result) {
      onScanSuccess?.(data);

      if (result.action === 'lock') {
        Alert.alert(
          '📸 Camera Locked',
          `Welcome! Your camera is now locked.\nGuest ID: ${result.guestId}`,
          [{ text: 'OK' }]
        );
      } else if (result.action === 'unlock') {
        Alert.alert(
          '🔓 Camera Unlocked',
          'Thank you for attending! Your camera is now unlocked.',
          [{ text: 'OK' }]
        );
      }
    }
  };

  if (!permission?.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>
          Camera permission is required
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        onBarcodeScanned={handleBarcodeScanned}
      >
        <View style={styles.overlay}>
          <View style={styles.scanArea}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>

          <Text style={styles.scanText}>Scan QR Code to {isInside ? 'Exit' : 'Enter'}</Text>

          {isInside && (
            <View style={styles.statusBox}>
              <Text style={styles.statusTitle}>🔒 CAMERA LOCKED</Text>
              <Text style={styles.statusText}>Guest: {guestId}</Text>
              <Text style={styles.statusText}>
                Entry: {entryTime ? new Date(entryTime).toLocaleTimeString() : 'N/A'}
              </Text>
            </View>
          )}

          {scannedData && (
            <View style={styles.feedbackBox}>
              <Text style={styles.feedbackText}>
                {isInside ? '✓ Exited Successfully' : '✓ Entered Successfully'}
              </Text>
            </View>
          )}
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#00ff00',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#00ff00',
  },
  topLeft: {
    top: -5,
    left: -5,
    borderTopWidth: 3,
    borderLeftWidth: 3,
  },
  topRight: {
    top: -5,
    right: -5,
    borderTopWidth: 3,
    borderRightWidth: 3,
  },
  bottomLeft: {
    bottom: -5,
    left: -5,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
  },
  bottomRight: {
    bottom: -5,
    right: -5,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  scanText: {
    color: '#fff',
    fontSize: 18,
    marginTop: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statusBox: {
    marginTop: 40,
    backgroundColor: 'rgba(255, 0, 0, 0.8)',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    width: '80%',
  },
  statusTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },
  feedbackBox: {
    position: 'absolute',
    bottom: 50,
    backgroundColor: 'rgba(0, 255, 0, 0.9)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  feedbackText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  permissionText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
});
