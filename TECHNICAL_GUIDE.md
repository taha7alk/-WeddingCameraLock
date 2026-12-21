# Implementation Guide - Wedding Camera Lock System

## Overview

This guide explains how the camera locking system works technically and how to extend it.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Mobile App (React Native)              │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────┐    ┌────────────────┐                │
│  │   QRScanner  │───▶│ CameraLockSrvc │                │
│  │  Component   │    │   (Business     │                │
│  └──────────────┘    │    Logic)       │                │
│                      └─────────┬────────┘                │
│                                │                        │
│  ┌────────────────────────────┴──────────────┐          │
│  │                                           │          │
│  ▼                                           ▼          │
│ ┌──────────────┐              ┌──────────────────────┐ │
│ │ Zustand      │              │ CameraInterception   │ │
│ │ Store        │              │ Service (Native)     │ │
│ │ (State)      │              └──────────────────────┘ │
│ └──────────────┘                       │               │
│       │                                 │               │
│       └─────────────────┬───────────────┘               │
│                         │                               │
│                    ┌────▼─────┐                        │
│                    │ Native    │                        │
│                    │ Modules   │                        │
│                    └───────────┘                        │
│                        │   │                            │
│         ┌──────────────┘   └──────────────┐            │
│         │                                  │            │
│         ▼                                  ▼            │
│    ┌─────────┐                      ┌──────────┐       │
│    │   iOS   │                      │ Android  │       │
│    │ Camera  │                      │  Camera  │       │
│    │ Control │                      │ Control  │       │
│    └─────────┘                      └──────────┘       │
│         │                                  │            │
└─────────┼──────────────────────────────────┼────────────┘
          │                                  │
          ▼                                  ▼
    ┌──────────┐                      ┌──────────┐
    │ iOS Sys  │                      │ Android  │
    │ Camera   │                      │ Sys      │
    │ API      │                      │ Camera   │
    └──────────┘                      │ API      │
                                      └──────────┘
```

## Component Details

### 1. QRScanner Component (`src/components/QRScanner.tsx`)

**Responsibilities:**
- Render camera view for QR scanning
- Handle barcode detection
- Display visual feedback (corner overlay, status box)
- Manage scan cooldown (prevent duplicate scans)

**Flow:**
```
Camera Permission Check
         ↓
Show Camera View
         ↓
Detect QR Code (via expo-barcode-scanner)
         ↓
Call handleBarcodeScanned()
         ↓
Call CameraLockService.handleQRCodeScanned()
         ↓
Show Alert (Success/Error)
         ↓
Call onScanSuccess callback
```

**Key Methods:**
- `handleBarcodeScanned()` - Called when QR detected
- `useCameraPermissions()` - Requests camera access

### 2. CameraLockService (`src/services/CameraLockService.ts`)

**Responsibilities:**
- Manage entry/exit logic
- Update global state
- Determine lock/unlock actions
- Track guest information

**Key Methods:**

```typescript
// Main QR handler
handleQRCodeScanned(data: string): {
  action: 'lock' | 'unlock',
  guestId: string
} | null

// Get current status
getLockStatus(): {
  isLocked: boolean,
  isInside: boolean,
  guestId: string,
  entryTime: string | null
}

// Manual control
blockCameraAccess(): void
allowCameraAccess(): void

// Reset state
resetState(): void
```

**State Transitions:**

```
                  SCAN ENTRY QR
                       │
    UNLOCKED    ◀──────┴───────▶    LOCKED
    isInside: false             isInside: true
    isLocked: false             isLocked: true
    guestId: ''                 guestId: '<scanned-id>'
    entryTime: null             entryTime: '<timestamp>'
                       │
                  SCAN EXIT QR
                       │
                    UNLOCKED
```

### 3. CameraInterceptionService (`src/services/CameraInterceptionService.ts`)

**Responsibilities:**
- Platform-specific camera blocking
- Call native modules (iOS/Android)
- Handle errors gracefully

**Methods:**
```typescript
blockCameraApp(): Promise<boolean>
unblockCameraApp(): Promise<boolean>
getBlockingStatus(): { blocked: boolean, platform: string }
```

**Platform Implementations:**

**Android:**
- Uses `SharedPreferences` to store block state
- Requires Device Admin or MDM for system-level blocking
- Logs operations for debugging

**iOS:**
- Uses `UserDefaults` for state storage
- Uses `AVCaptureDevice` for camera restrictions
- Requires app-level implementation

### 4. Zustand Store (`src/store/cameraStore.ts`)

**State:**
```typescript
{
  isLocked: boolean           // Camera locked?
  isInside: boolean           // Guest inside?
  guestId: string            // Guest ID
  entryTime: string | null   // Entry timestamp
  cameraPermissionGranted: boolean
}
```

**Actions:**
```typescript
lockCamera()           // Set isLocked = true
unlockCamera()         // Set isLocked = false
setInside(bool)        // Set isInside
setGuestId(string)     // Set guestId
setEntryTime(string)   // Set entryTime
reset()               // Reset to initial state
```

## Data Flow Example

### Entry Scenario

```
Guest scans Entry QR Code
│
├─ QRScanner component detects barcode
│
├─ handleBarcodeScanned() called with data="WEDDING-ENTRY"
│
├─ Call CameraLockService.handleQRCodeScanned("WEDDING-ENTRY")
│
├─ Service checks: isInside is false?
│  └─ YES → Entry flow
│
├─ Service updates Zustand store:
│  ├─ setInside(true)
│  ├─ setGuestId("WEDDING-ENTRY")
│  ├─ setEntryTime(new Date().toISOString())
│  └─ lockCamera()
│
├─ Service returns: { action: 'lock', guestId: 'WEDDING-ENTRY' }
│
├─ onScanSuccess callback triggered
│
├─ Call CameraInterceptionService.blockCameraApp()
│  └─ Calls native iOS/Android modules
│
├─ Show Alert: "✓ Entered Successfully - Camera Locked"
│
└─ UI updates to show locked state (red border, status text)
```

### Exit Scenario

```
Guest scans Exit QR Code
│
├─ QRScanner component detects barcode
│
├─ handleBarcodeScanned() called with data="WEDDING-EXIT"
│
├─ Call CameraLockService.handleQRCodeScanned("WEDDING-EXIT")
│
├─ Service checks: isInside is true?
│  └─ YES → Exit flow
│
├─ Service updates Zustand store:
│  ├─ setInside(false)
│  ├─ setGuestId('')
│  ├─ setEntryTime(null)
│  └─ unlockCamera()
│
├─ Service returns: { action: 'unlock', guestId: '' }
│
├─ onScanSuccess callback triggered
│
├─ Call CameraInterceptionService.unblockCameraApp()
│  └─ Calls native iOS/Android modules
│
├─ Show Alert: "✓ Exited Successfully - Camera Unlocked"
│
└─ UI updates to show unlocked state (green border)
```

## Native Module Integration

### iOS Module (CameraBlocker.swift)

```swift
@objc(CameraBlocker)
class CameraBlocker: NSObject {
  @objc func blockCamera(_ resolve, reject)
  @objc func unblockCamera(_ resolve, reject)
  @objc func isCameraBlocked(_ resolve, reject)
}
```

**Integration Steps:**

1. Add to `ios/[ProjectName].podspec`:
   ```ruby
   s.source_files = "*.swift"
   ```

2. Link in native code:
   ```swift
   RCT_EXTERN_METHOD(blockCamera:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)
   ```

### Android Module (CameraBlockerModule.java)

```java
public class CameraBlockerModule extends ReactContextBaseJavaModule {
  @ReactMethod
  public void blockCamera(Promise promise)
  
  @ReactMethod
  public void unblockCamera(Promise promise)
  
  @ReactMethod
  public void isCameraBlocked(Promise promise)
}
```

**Integration Steps:**

1. Register in `MainActivity.java`:
   ```java
   @Override
   protected List<ReactPackage> getPackages() {
     return Arrays.asList(
       new MainReactPackage(),
       new CameraBlockerPackage()
     );
   }
   ```

2. Add permissions to `AndroidManifest.xml`:
   ```xml
   <uses-permission android:name="android.permission.CAMERA" />
   ```

## Extending the System

### Add Guest Database

```typescript
// services/GuestDatabase.ts
import SQLite from 'react-native-sqlite-storage';

export class GuestDatabase {
  async recordEntry(guestId: string): Promise<void> {
    // INSERT into guests table
  }
  
  async recordExit(guestId: string): Promise<void> {
    // UPDATE guests table
  }
  
  async getAttendanceReport(): Promise<Guest[]> {
    // SELECT all guests
  }
}
```

### Add Notifications

```typescript
// services/NotificationService.ts
import * as Notifications from 'expo-notifications';

export class NotificationService {
  async notifyEntry(guestId: string): Promise<void> {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Camera Locked',
        body: `Welcome! Camera locked for guest: ${guestId}`
      },
      trigger: null
    });
  }
}
```

### Add Photo Blocking

```typescript
// services/MediaBlockingService.ts
export class MediaBlockingService {
  async preventPhotoCapture(): Promise<boolean> {
    // Intercept camera intent on Android
    // Block AVCaptureSession on iOS
  }
  
  async stripMetadata(photo: Photo): Promise<Photo> {
    // Remove EXIF data
  }
}
```

## Offline Functionality

**All Data is Local:**
- State stored in Zustand (memory)
- Optionally in SQLite (on disk)
- No cloud sync needed
- Works without internet

**Persistence Options:**

1. **Memory Only** (default)
   - Cleared on app restart
   - Fast access

2. **SQLite** (optional)
   - Survives app restart
   - Query-able data
   - Requires React Native SQLite Storage

## Security Considerations

### App-Level

✅ **What's Protected:**
- Camera access through the app
- Photo capture in guest's native camera app
- Recording while locked

❌ **What's NOT Protected:**
- System-level camera access (requires MDM)
- Rooted/Jailbroken devices
- Native OS camera if device modified

### Best Practices

1. **Secure QR Code Distribution**
   - Don't email QR codes
   - Don't share digitally
   - Only print physical copies

2. **Data Privacy**
   - All data local to device
   - Cleared after event
   - No third-party access

3. **Device Requirements**
   - Standard iOS/Android device
   - No special permissions needed
   - App works in background

## Deployment Checklist

- [ ] Test on iOS device
- [ ] Test on Android device
- [ ] Verify QR code detection
- [ ] Check emergency unlock
- [ ] Test permission prompts
- [ ] Verify battery usage
- [ ] Load test with multiple devices
- [ ] Prepare QR code prints
- [ ] Brief staff on procedures
- [ ] Have backup QR codes
- [ ] Test camera lock persistence
- [ ] Verify offline functionality

## Troubleshooting

### App Won't Start

```bash
# Clear cache
npm run reset-project

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild native modules
npm run ios
# or
npm run android
```

### Camera Permission Denied

**iOS:** Settings > Privacy > Camera > Allow App
**Android:** Settings > Apps > Wedding Camera Lock > Permissions > Camera

### Native Module Not Found

```bash
# For iOS
cd ios && pod install && cd ..
npm run ios

# For Android
./gradlew clean
npm run android
```

## Performance Tips

1. **Optimize QR scanning**
   - Increase barcode detection timeout
   - Reduce frame processing rate
   - Use native code for detection

2. **Reduce memory usage**
   - Lazy load screens
   - Clear camera resources
   - Optimize image sizes

3. **Improve battery life**
   - Disable camera when not scanning
   - Use efficient state updates
   - Minimize background tasks

## Testing Strategy

1. **Unit Tests**
   - Test CameraLockService logic
   - Test state transitions
   - Test error handling

2. **Integration Tests**
   - Test QR scanning flow
   - Test camera lock/unlock
   - Test state persistence

3. **E2E Tests**
   - Test full entry/exit flow
   - Test multiple rapid scans
   - Test emergency unlock

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## References

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Camera](https://github.com/react-native-camera/react-native-camera)
- [Expo Barcode Scanner](https://docs.expo.dev/versions/latest/sdk/barcode-scanner/)
- [Zustand](https://github.com/pmndrs/zustand)
- [AVCaptureDevice (iOS)](https://developer.apple.com/documentation/avfoundation/avcapturedevice)
- [CameraManager (Android)](https://developer.android.com/reference/android/hardware/Camera)
