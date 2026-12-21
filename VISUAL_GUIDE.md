# Wedding Camera Lock - Visual Guide

## 🎯 System Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    GUEST JOURNEY                            │
└─────────────────────────────────────────────────────────────┘

BEFORE WEDDING
└─ Couple: Installs app, generates QR codes, prints them
└─ Guests: Nothing (no prior setup needed)
└─ Venue: QR codes printed and mounted

WEDDING DAY - ARRIVAL
┌────────────────────────────────────────┐
│  Guest Arrives at Venue Entrance       │
├────────────────────────────────────────┤
│  Staff: "Welcome! Scan this QR code    │
│          to lock your camera"          │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  Guest Opens App                       │
│  Camera Permission: Grant Access       │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  Guest Points Phone at Entry QR Code   │
│  Scans Successfully                    │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  App Shows:                            │
│  ✓ Entered Successfully                │
│  🔒 CAMERA LOCKED                      │
│  Guest ID: [data]                      │
└────────────────────────────────────────┘
              ↓
        CAMERA IS LOCKED
        (Can't take photos)
              ↓
        (Ceremony & Reception)
              ↓

WEDDING DAY - DEPARTURE
┌────────────────────────────────────────┐
│  Guest Approaches Exit                 │
├────────────────────────────────────────┤
│  Staff: "Scan this QR code to leave    │
│          and unlock camera"            │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  Guest Opens App (Already Has It)      │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  Guest Points Phone at Exit QR Code    │
│  Scans Successfully                    │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  App Shows:                            │
│  ✓ Exited Successfully                 │
│  🔓 CAMERA UNLOCKED                    │
└────────────────────────────────────────┘
              ↓
        CAMERA IS UNLOCKED
        (Can take photos again)
              ↓
        Guest Leaves & Enjoys Photos
```

## 📱 App Screen Layouts

### Entry - Unlocked State
```
┌─────────────────────────────────┐
│  Wedding Camera Lock            │
│  Protect Guest Privacy          │
├─────────────────────────────────┤
│                                 │
│    ┌─────────────────────┐      │
│    │ ┌───────────────┐   │      │
│    │ │               │   │      │
│    │ │  Live Camera  │   │      │
│    │ │  Feed (QR     │   │      │
│    │ │  Visible)     │   │      │
│    │ │               │   │      │
│    │ └───────────────┘   │      │
│    │  Scan QR to Enter   │      │
│    └─────────────────────┘      │
│                                 │
├─────────────────────────────────┤
│ 🟢 CAMERA UNLOCKED              │
│ Ready to scan entry QR code     │
├─────────────────────────────────┤
```

### Entry - Locked State
```
┌─────────────────────────────────┐
│  Wedding Camera Lock            │
│  Protect Guest Privacy          │
├─────────────────────────────────┤
│                                 │
│    ┌─────────────────────┐      │
│    │ ┌───────────────┐   │      │
│    │ │               │   │      │
│    │ │  Live Camera  │   │      │
│    │ │  Feed (QR     │   │      │
│    │ │  Visible)     │   │      │
│    │ │               │   │      │
│    │ └───────────────┘   │      │
│    │ Scan QR to Exit     │      │
│    └─────────────────────┘      │
│                                 │
├─────────────────────────────────┤
│ 🔴 CAMERA LOCKED                │
│ Guest: GUEST-001                │
│ Entered: 2:30 PM                │
├─────────────────────────────────┤
│ ⚠️ Emergency Unlock             │
├─────────────────────────────────┤
```

## 🏗️ Technical Architecture

```
┌────────────────────────────────────────────────────┐
│          React Native Expo App Layer               │
├────────────────────────────────────────────────────┤
│                                                    │
│  ┌──────────────┐                                 │
│  │   QRScanner  │                                 │
│  │  Component   │─────┐                           │
│  └──────────────┘     │                           │
│                       │                           │
│  ┌──────────────┐     │                           │
│  │   App UI     │     │                           │
│  │  (Main)      │◄────┤                           │
│  └──────────────┘     │                           │
│                       ▼                           │
│            ┌──────────────────┐                  │
│            │ CameraLockService│                  │
│            │   (Business      │                  │
│            │    Logic)        │                  │
│            └────────┬─────────┘                  │
│                     │                            │
│    ┌────────────────┼──────────────┐            │
│    │                │              │            │
│    ▼                ▼              ▼            │
│ ┌──────┐      ┌──────────┐    ┌────────┐      │
│ │Store │      │Intercept.│    │QR Gen. │      │
│ │      │      │Service   │    │Utility │      │
│ └──────┘      └────┬─────┘    └────────┘      │
│                    │                           │
│    ┌───────────────┼───────────────┐          │
│    │               │               │          │
│    ▼               ▼               ▼          │
│ ┌──────────────────────────────────────┐     │
│ │      Native Module Layer             │     │
│ ├──────────────────────────────────────┤     │
│ │  iOS Module (CameraBlocker.swift)    │     │
│ │  Android Module (CameraBlocker.java) │     │
│ └──────────┬───────────────────────────┘     │
│            │                                  │
└────────────┼──────────────────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │  iOS Camera API    │
    │  Android Camera    │
    │  API               │
    └────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │  Device Camera     │
    │  Hardware          │
    └────────────────────┘
```

## 🔄 Data Flow

```
User Scans QR Code
        │
        ▼
QRScanner Component detects barcode
        │
        ├─ Extract QR data: "WEDDING-ENTRY"
        │
        ▼
Call CameraLockService.handleQRCodeScanned()
        │
        ├─ Check current state: isInside?
        │
        ├─ If NO (first scan):
        │  ├─ Set isInside = true
        │  ├─ Set guestId = data
        │  ├─ Set isLocked = true
        │  └─ Return: { action: 'lock' }
        │
        ├─ If YES (second scan):
        │  ├─ Set isInside = false
        │  ├─ Clear guestId
        │  ├─ Set isLocked = false
        │  └─ Return: { action: 'unlock' }
        │
        ▼
Zustand Store Updated (all UI re-renders)
        │
        ▼
Call CameraInterceptionService
        │
        ├─ Detect Platform (iOS or Android)
        │
        ├─ If iOS:
        │  └─ Call Native CameraBlocker.swift
        │
        ├─ If Android:
        │  └─ Call Native CameraBlockerModule.java
        │
        ▼
Native Module Updates Camera Permission
        │
        ├─ Blocks app access to camera
        │  OR
        ├─ Allows app access to camera
        │
        ▼
Show Alert to User
        │
        ├─ "✓ Entered Successfully"
        │  OR
        ├─ "✓ Exited Successfully"
        │
        ▼
UI Updates with New Status
        │
        └─ Shows locked/unlocked indicator
```

## 📊 Event Timeline

```
Timeline          Task                     Responsibility
─────────────────────────────────────────────────────────
1 Week            Review docs              Couple/Tech person
Before            Test app

2 Days            Generate QR codes        Couple/Tech person
Before            Print & backup copies

1 Day              Venue setup              Couple/Staff
Before             Mount QR codes
                   Brief staff
                   Test QR scanning

30 mins            Final app test           Staff
Before Event       Check lighting
                   Charge devices

DURING             Guest arrives            Staff
EVENT              Guides to Entry QR       Guest
                   Guest scans              Guest's phone
                   Camera locks             App
                   
                   ... ceremony/reception ..
                   
                   Guest departs            Guest
                   Guides to Exit QR        Staff
                   Guest scans              Guest's phone
                   Camera unlocks           App

AFTER              Collect feedback         Couple
EVENT              Reset devices            Tech person
                   Archive codes (opt.)
```

## 🎯 State Transitions

```
                    Initial State
                    ┌─────────────┐
                    │ Unlocked    │
                    │ Outside     │
                    │ No Guest ID │
                    └──────┬──────┘
                           │
                    Scan ENTRY QR
                           │
                           ▼
                    ┌─────────────────┐
                    │ LOCKED          │
                    │ Inside          │
                    │ Has Guest ID    │
                    │ Entry Time Set  │
                    │ RED indicator   │
                    └──────┬──────────┘
                           │
                    Scan EXIT QR
                           │
                           ▼
                    ┌─────────────┐
                    │ Unlocked    │
                    │ Outside     │
                    │ No Guest ID │
                    │ GRN indictr │
                    └──────┬──────┘
                           │
                    Ready for next guest
```

## 🔐 Security Layers

```
Layer 1: App-Level Permission
┌────────────────────────────────┐
│ App checks: Is camera locked?  │
│ If YES: Prevents access        │
│ If NO: Allows access           │
└────────────────────────────────┘
            │
            ▼
Layer 2: Native Module Level (iOS/Android)
┌────────────────────────────────┐
│ iOS: AVCaptureDevice setting   │
│ Android: SharedPreferences     │
│ Blocks system-level camera API │
└────────────────────────────────┘
            │
            ▼
Layer 3: Local Data Storage
┌────────────────────────────────┐
│ All data: Device only          │
│ No cloud: No external servers  │
│ No tracking: No analytics      │
│ Auto cleanup: Data deleted     │
└────────────────────────────────┘
```

## 📲 QR Code Placement Diagram

```
Venue Layout:

    ┌─────────────────────────────────────┐
    │         WEDDING VENUE               │
    │                                     │
    │  ┌─────────────────────────────┐   │
    │  │    CEREMONY AREA            │   │
    │  │                             │   │
    │  │    ┌─────────────────┐      │   │
    │  │    │   Altar/Stage   │      │   │
    │  │    └─────────────────┘      │   │
    │  │                             │   │
    │  └─────────────────────────────┘   │
    │                                     │
    │  ┌─────────────────────────────┐   │
    │  │    RECEPTION AREA           │   │
    │  │                             │   │
    │  │    Tables & Dance Floor     │   │
    │  │                             │   │
    │  └─────────────────────────────┘   │
    │                                     │
    └─────────────────────────────────────┘
      ▲                               ▼
   ENTRY                            EXIT
   
   📍 ENTRY QR CODE               📍 EXIT QR CODE
   - Mount at eye level            - Mount at eye level
   - 5-6 feet high                - 5-6 feet high
   - Good lighting                - Good lighting
   - Clear signage                - Clear signage
   - Protected from weather       - Protected from weather
   - 2-3 backup copies            - 2-3 backup copies
```

## 🚀 Deployment Architecture

```
Development    →    Testing    →    Production
  (Local)       (Simulator)       (Real Devices)
     │               │                  │
     ├─npm start      │                  │
     ├─localhost      │                  │
     │                │                  │
     │        ┌───────▼─────────┐       │
     │        │ Expo Go App     │       │
     │        │ (Android/iOS)   │       │
     │        └────────────────┘        │
     │                                  │
     └──────────────┬────────────────────┘
                    │
         Build & Deploy Process
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
   Build Android           Build iOS
   (APK)                   (IPA)
   │                       │
   ├─ eas build             ├─ eas build
   │  --platform            │  --platform
   │  android               │  ios
   │                        │
   ▼                        ▼
   │                        │
   └───────────┬────────────┘
               │
        Distribution
               │
   ┌───────────┴───────────┐
   │                       │
   ▼                       ▼
Google Play             App Store
Store                   (iTunes)
```

---

This visual guide helps you understand how the system works at a glance!
