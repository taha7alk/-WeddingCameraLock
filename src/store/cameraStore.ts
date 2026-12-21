import { create } from 'zustand';

export interface CameraLockState {
  isLocked: boolean;
  isInside: boolean;
  guestId: string;
  entryTime: string | null;
  cameraPermissionGranted: boolean;
  lockCamera: () => void;
  unlockCamera: () => void;
  setInside: (inside: boolean) => void;
  setGuestId: (id: string) => void;
  setEntryTime: (time: string | null) => void;
  setCameraPermission: (granted: boolean) => void;
  reset: () => void;
}

export const useCameraStore = create<CameraLockState>((set) => ({
  isLocked: false,
  isInside: false,
  guestId: '',
  entryTime: null,
  cameraPermissionGranted: false,
  lockCamera: () => set({ isLocked: true }),
  unlockCamera: () => set({ isLocked: false }),
  setInside: (inside) => set({ isInside: inside }),
  setGuestId: (id) => set({ guestId: id }),
  setEntryTime: (time) => set({ entryTime: time }),
  setCameraPermission: (granted) => set({ cameraPermissionGranted: granted }),
  reset: () =>
    set({
      isLocked: false,
      isInside: false,
      guestId: '',
      entryTime: null,
    }),
}));
