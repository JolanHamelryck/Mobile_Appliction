import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Pressable, Text } from 'react-native';
import type { CameraViewProps } from 'expo-camera';

type MockCamera = { status: 'undetermined' | 'granted' | 'denied'; code?: string };
// Storybook simulates camera permission and scans without accessing a device camera.
const CameraContext = createContext<MockCamera>({ status: 'undetermined' });

export function CameraMockProvider({ children, status, code }: MockCamera & { children: React.ReactNode }) {
  return <CameraContext.Provider value={{ status, code }}>{children}</CameraContext.Provider>;
}

export function useCameraPermissions() {
  const { status } = useContext(CameraContext);
  const [permission, setPermission] = useState<MockCamera['status'] | null>(null);
  const get = useCallback(async () => {
    setPermission(status);
    return status;
  }, [status]);
  const request = useCallback(async () => {
    setPermission('granted');
    return 'granted';
  }, []);
  return [permission === null ? null : { status: permission, granted: permission === 'granted' }, request, get] as const;
}

export function CameraView({ style, onBarcodeScanned }: CameraViewProps) {
  const { code } = useContext(CameraContext);
  useEffect(() => {
    if (code !== undefined) {
      onBarcodeScanned?.({
        type: 'qr',
        data: code,
        cornerPoints: [],
        bounds: { origin: { x: 0, y: 0 }, size: { width: 0, height: 0 } },
      });
    }
  }, [code, onBarcodeScanned]);
  return <Pressable style={style}><Text>Mock camera preview</Text></Pressable>;
}
