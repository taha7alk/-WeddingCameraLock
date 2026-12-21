import { useCameraStore } from '../store/cameraStore';

class CameraLockService {
  private static instance: CameraLockService;

  private constructor() {}

  public static getInstance(): CameraLockService {
    if (!CameraLockService.instance) {
      CameraLockService.instance = new CameraLockService();
    }
    return CameraLockService.instance;
  }

  public handleQRCodeScanned(data: string): {
    action: 'lock' | 'unlock';
    guestId: string;
  } | null {
    try {
      const { isInside } = useCameraStore.getState();

      if (!isInside) {
        // First scan - Entry, lock the camera
        const guestId = data.trim();
        useCameraStore.setState({
          isInside: true,
          guestId: guestId,
          entryTime: new Date().toISOString(),
          isLocked: true,
        });

        return { action: 'lock', guestId };
      } else {
        // Second scan - Exit, unlock the camera
        useCameraStore.setState({
          isInside: false,
          isLocked: false,
          guestId: '',
          entryTime: null,
        });

        return { action: 'unlock', guestId: '' };
      }
    } catch (error) {
      console.error('Error handling QR code:', error);
      return null;
    }
  }

  public resetState(): void {
    useCameraStore.getState().reset();
  }

  public getLockStatus(): {
    isLocked: boolean;
    isInside: boolean;
    guestId: string;
    entryTime: string | null;
  } {
    const { isLocked, isInside, guestId, entryTime } =
      useCameraStore.getState();

    return {
      isLocked,
      isInside,
      guestId,
      entryTime,
    };
  }

  public blockCameraAccess(): void {
    useCameraStore.getState().lockCamera();
  }

  public allowCameraAccess(): void {
    useCameraStore.getState().unlockCamera();
  }
}

export default CameraLockService.getInstance();
