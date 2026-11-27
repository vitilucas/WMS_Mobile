import { Button, alert, useTheme } from '@hproinformatica/hpro-components'
import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera'
import { Fragment, useEffect, useState } from 'react'
import { Icon } from '../Icon'
import { View } from '../View'
import { styles } from './styles'
import type { BarcodeResult, CameraProps } from './types'

export function barcodeToString(result: BarcodeResult | string): string {
  if (typeof result === 'string') {
    return result
  }
  return result.data
}

export function Camera(props: CameraProps) {

  /* Contexts */
  const [status, requestPermission] = useCameraPermissions()
  const theme = useTheme()

  /* States */
  const [ready, setReady] = useState(false)

  /* Hooks */
  useEffect(() => {
    ; (async () => {
      const { granted } = await requestPermission()

      if (!granted)
        alert({
          title: 'Atenção',
          message: 'Permissão para acessar a câmera negada',
          neutralText: 'Ok',
        })
    })()
  }, [])

  /* Functions */
  async function onBarcodeScanned(result: BarcodeScanningResult) {
    if (!ready) return
    setReady(false)
    await props.onBarcodeScanned(result)
  }

  function onPress() {
    setReady(!ready)
  }

  // return null
  if (!props.visible) return null

  return (
    <Fragment>
      <View style={styles.container}>
        <CameraView
          // barcodeScannerSettings={{
          // 	barcodeTypes: ['code128', 'ean8', 'ean13'],
          // }}
          mode={'picture'}
          style={styles.camera}
          zoom={0}
          onBarcodeScanned={onBarcodeScanned}
        >
          <View style={styles.view}>
            <Button
              disabled={!status?.granted}
              onPress={onPress}
              style={{
                ...styles.button,
                backgroundColor: ready
                  ? theme.value.primary
                  : theme.value.background,
              }}
            >
              <Icon
                color={theme.value.foregroundText}
                name={'barcode-scan'}
                size={16}
              />
            </Button>
          </View>
        </CameraView>
      </View>
    </Fragment>
  )
}
