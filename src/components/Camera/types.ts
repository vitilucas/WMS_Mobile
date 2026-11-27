import type { BarcodeScanningResult } from 'expo-camera'

export type BarcodeResult = BarcodeScanningResult | string

export interface CameraProps {
  visible: boolean
  onBarcodeScanned: (result: BarcodeResult) => Promise<void> | void
}
