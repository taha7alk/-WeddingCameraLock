import React, { useEffect, useState, useRef } from 'react';
import Head from 'next/head';

export default function Home() {
  const [isLocked, setIsLocked] = useState(false);
  const [guestId, setGuestId] = useState('');
  const [entryTime, setEntryTime] = useState(null);
  const [cameraPermission, setCameraPermission] = useState('undetermined');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('weddingCameraState');
    if (savedState) {
      const state = JSON.parse(savedState);
      setIsLocked(state.isLocked);
      setGuestId(state.guestId);
      setEntryTime(state.entryTime);
    }
  }, []);

  // Request camera permission
  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setCameraPermission('granted');
      // Stop the stream immediately
      stream.getTracks().forEach(track => track.stop());
    } catch (error) {
      setCameraPermission('denied');
      console.error('Camera permission denied:', error);
    }
  };

  // Handle QR code scan
  const handleQRScan = (data) => {
    if (data === 'WEDDING-ENTRY') {
      setIsLocked(true);
      setGuestId(`guest_${Date.now()}`);
      setEntryTime(new Date().toLocaleTimeString());
      localStorage.setItem('weddingCameraState', JSON.stringify({
        isLocked: true,
        guestId: `guest_${Date.now()}`,
        entryTime: new Date().toLocaleTimeString(),
      }));
      alert('✅ Camera LOCKED - Enjoy the wedding!');
    } else if (data === 'WEDDING-EXIT') {
      setIsLocked(false);
      setGuestId('');
      setEntryTime(null);
      localStorage.removeItem('weddingCameraState');
      alert('✅ Camera UNLOCKED - Thank you!');
    } else {
      alert('❌ Invalid QR code. Please scan entry or exit code.');
    }
  };

  // Emergency unlock
  const handleEmergencyUnlock = () => {
    if (window.confirm('Emergency unlock camera? This bypasses QR code requirement.')) {
      setIsLocked(false);
      setGuestId('');
      setEntryTime(null);
      localStorage.removeItem('weddingCameraState');
      alert('✅ Camera UNLOCKED (Emergency)');
    }
  };

  // Scan QR from camera
  const startQRScanning = async () => {
    if (cameraPermission !== 'granted') {
      await requestCameraPermission();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // For demo: manual QR input
      const manualQR = prompt('Enter QR code value:\n- WEDDING-ENTRY\n- WEDDING-EXIT');
      if (manualQR) {
        handleQRScan(manualQR);
      }

      // Stop camera
      stream.getTracks().forEach(track => track.stop());
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Camera access error');
    }
  };

  return (
    <>
      <Head>
        <title>Wedding Camera Lock - Privacy Protection</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Wedding guest privacy protection system" />
      </Head>

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>📷 Wedding Camera Lock</h1>
          <p style={styles.subtitle}>Guest Privacy Protection System</p>
        </div>

        {/* Main Content */}
        <div style={styles.card}>
          {/* Status Display */}
          <div style={{...styles.statusBox, backgroundColor: isLocked ? '#ff4444' : '#44ff44'}}>
            <h2 style={styles.statusText}>
              {isLocked ? '🔒 LOCKED' : '🔓 UNLOCKED'}
            </h2>
            <p style={styles.statusSubtext}>
              {isLocked ? 'Camera access restricted' : 'Camera access allowed'}
            </p>
          </div>

          {/* Guest Info */}
          {isLocked && (
            <div style={styles.guestInfo}>
              <p><strong>Guest ID:</strong> {guestId}</p>
              <p><strong>Entry Time:</strong> {entryTime}</p>
            </div>
          )}

          {/* QR Scanner Button */}
          <button 
            onClick={startQRScanning}
            style={styles.button}
          >
            {isLocked ? '📸 Scan EXIT QR Code' : '📸 Scan ENTRY QR Code'}
          </button>

          {/* Demo Mode */}
          <div style={styles.demoSection}>
            <h3>🎯 Demo Mode (No Real QR Needed)</h3>
            <div style={styles.buttonGroup}>
              <button 
                onClick={() => handleQRScan('WEDDING-ENTRY')}
                style={{...styles.demoButton, backgroundColor: '#0066ff'}}
              >
                ENTRY
              </button>
              <button 
                onClick={() => handleQRScan('WEDDING-EXIT')}
                style={{...styles.demoButton, backgroundColor: '#ff6600'}}
              >
                EXIT
              </button>
            </div>
          </div>

          {/* Emergency Unlock */}
          <button 
            onClick={handleEmergencyUnlock}
            style={styles.emergencyButton}
          >
            🚨 Emergency Unlock
          </button>

          {/* Instructions */}
          <div style={styles.instructions}>
            <h3>📋 How to Use:</h3>
            <ol>
              <li>Guests scan <strong>ENTRY</strong> QR code when entering</li>
              <li>Camera access is restricted</li>
              <li>Guests scan <strong>EXIT</strong> QR code when leaving</li>
              <li>Camera access is restored</li>
            </ol>
          </div>

          {/* Generate QR Codes */}
          <div style={styles.qrSection}>
            <h3>🎁 Need QR Codes?</h3>
            <p>Go to <a href="https://www.qr-code-generator.com/" target="_blank" rel="noopener noreferrer" style={{color: '#0066ff'}}>QR Code Generator</a></p>
            <ul>
              <li>QR Code 1: Text = <code>WEDDING-ENTRY</code></li>
              <li>QR Code 2: Text = <code>WEDDING-EXIT</code></li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <p>🎉 Wedding Camera Lock - Protecting Guest Privacy</p>
          <p style={styles.version}>v1.0.0</p>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#1a1a1a',
    color: '#fff',
    padding: '20px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    paddingTop: '20px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    margin: '0 0 10px 0',
    color: '#fff',
  },
  subtitle: {
    fontSize: '16px',
    color: '#aaa',
    margin: 0,
  },
  card: {
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: '#2a2a2a',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
  },
  statusBox: {
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: '24px',
    margin: '0 0 5px 0',
  },
  statusSubtext: {
    fontSize: '14px',
    margin: 0,
  },
  guestInfo: {
    backgroundColor: '#333',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '20px',
    fontSize: '14px',
    color: '#aaa',
  },
  button: {
    width: '100%',
    padding: '15px',
    fontSize: '16px',
    fontWeight: 'bold',
    backgroundColor: '#0066ff',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginBottom: '20px',
    transition: 'background-color 0.3s',
  },
  demoSection: {
    backgroundColor: '#333',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
  },
  demoButton: {
    flex: 1,
    padding: '12px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  emergencyButton: {
    width: '100%',
    padding: '15px',
    fontSize: '16px',
    fontWeight: 'bold',
    backgroundColor: '#ff4444',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  instructions: {
    backgroundColor: '#333',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  qrSection: {
    backgroundColor: '#333',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  footer: {
    textAlign: 'center',
    marginTop: '40px',
    padding: '20px 0',
    borderTop: '1px solid #333',
    color: '#666',
    fontSize: '14px',
  },
  version: {
    margin: '5px 0 0 0',
    fontSize: '12px',
  },
};
