import { Camera, Icon, View } from '@/components'
import { useProfile } from '@/contexts/profile'
import { useSound } from '@/contexts/sound'
import { useUser } from '@/contexts/user'
import { onScanAco } from '@/functions/aco'
import { onScanDes } from '@/functions/des'
import { Container, FloatingButton, Input, InputRef, alert, confirm, useTheme } from '@hproinformatica/hpro-components'
import { isNull } from '@hproinformatica/hpro-functions'
import type { BarcodeScanningResult } from 'expo-camera'
import { useFocusEffect, useRouter } from 'expo-router'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { onCalcFields, onGoBack, onSubmit } from './events'
import { styles } from './styles'
import type { CalcFields } from './types'

export default function ScreenTransferPacking() {
  /* Contexts */
  const profile = useProfile()
  const router = useRouter()
  const sound = useSound()
  const theme = useTheme()
  const user = useUser()

  /* States */
  const [data, setData] = useState<CalcFields>(onCalcFields({}))
  const [scannerTarget, setScannerTarget] = useState<string>('')

  /* Refs */
  const refDes = useRef<InputRef>(null)
  const refAco = useRef<InputRef>(null)
  const refQtd = useRef<InputRef>(null)

  const tok = String(user.get('tok'))
  const emp = Number(user.get('emp'))
  const dep = Number(profile.get('dep'))

  useFocusEffect(
    useCallback(() => {
      handleProcess()
    }, []),
  )

  useEffect(() => {
    if (Boolean(data.des) && Boolean(data.aco))
      handleSubmit()
  }, [data])

  /* Actions */
  function handleClear(isSubmit: boolean = false) {
    if (isSubmit)
      return setData((prev) =>
        onCalcFields({
          ...prev,
          emp,
          des: 0,
          desbar: '',
          aco: '',
          acobar: '',
        }),
      )

    setData(
      onCalcFields({
        emp,
        des: 0,
        desbar: '',
        aco: '',
        acobar: '',
      }),
    )
  }

  async function handleGoBack() {
    if (await onGoBack()) {
      handleClear()
      router.back()
    }
  }

  async function handleProcess(isSubmit: boolean = false) {
    // loading.setValue(true)
    try {
      if (!isSubmit) refDes.current?.focus()
      handleClear(isSubmit)
    } finally {
      // loading.setValue(false)
    }
  }

  async function handleSubmit() {
    const _data = onCalcFields(data)
    if (!_data.des) {
      await alert({
        title: 'Atenção',
        message: 'Informe o destino.',
      })
      refDes.current?.focus()
      return
    }

    if (!_data.aco) {
      await alert({
        title: 'Atenção',
        message: 'Informe o acondicionamento.',
      })
      refAco.current?.focus()
      return
    }

    if (!(await confirm({
      title: 'Confirmação',
      message: `Deseja realmente transferir o acondicionamento?`,
      negativeText: 'Cancelar',
      positiveText: 'Transferir',
    }))) {
      return
    }

    // loading.setValue(true)
    try {
      if (
        !(await onSubmit({
          tok,
          emp,
          dep,
          loa: _data.des ?? 0,
          aco: _data.aco ?? ''
        }))
      )
        return
      await handleProcess(true)
    } finally {
      // loading.setValue(false)
    }
  }

  /* Destination */
  function handleChangeDes(value: string) {
    setData((prev) =>
      onCalcFields({
        ...prev,
        des: 0,
        desbar: value,
      }),
    )
  }

  function handleClearDes() {
    handleChangeDes('')
  }

  function handleToggleScanDes() {
    handleToogleScan('des')
  }

  async function handleScanDes(result?: BarcodeScanningResult | string) {
    if (Boolean(data.des)) return

    let scannedText = ''
    if (typeof result === 'string') {
      scannedText = result
    } else {
      scannedText = result?.data ? result.data : data.desbar ?? ''
    }

    const bar = onCalcFields({
      ...data,
      desbar: scannedText,
    }).desbar ?? ''

    if (bar === '') return

    // loading.setValue(true)
    try {
      const des = await onScanDes({ tok, emp, dep, bar })
      if (isNull(des)) {
        await sound.fail()
        handleClearDes()
        return refDes.current?.focus()
      }
      await sound.success()

      if (Boolean(scannerTarget)) setScannerTarget('aco')

      refAco.current?.focus()

      setData((prev) =>
        onCalcFields({
          ...prev,
          des: des.cod,
          desbar: des.sig || des.des
        }),
      )
    } finally {
      // loading.setValue(false)
    }
  }

  /* Acondicionamento */
  function handleChangeAco(value: string) {
    setData((prev) =>
      onCalcFields({
        ...prev,
        aco: '',
        acobar: value,
      }),
    )
  }

  function handleClearAco() {
    handleChangeAco('')
  }

  function handleToggleScanAco() {
    handleToogleScan('aco')
  }

  async function handleScanAco(result?: BarcodeScanningResult | string) {
    if (Boolean(data.aco)) return

    let scannedText = ''
    if (typeof result === 'string') {
      scannedText = result
    } else {
      scannedText = result?.data ? result.data : data.acobar ?? ''
    }

    const bar = onCalcFields({
      ...data,
      acobar: scannedText,
    }).acobar ?? ''

    if (bar === '') return

    // loading.setValue(true)
    try {
      const aco = await onScanAco({ tok, emp, dep, bar })
      if (isNull(aco)) {
        await sound.fail()
        handleClearAco()
        return refAco.current?.focus()
      }

      await sound.success()
      if (Boolean(scannerTarget)) setScannerTarget('')

      setData((prev) =>
        onCalcFields({
          ...prev,
          aco: aco.aco,
          acobar: aco.acodes
        }),
      )
    } finally {
      // loading.setValue(false)
    }
  }

  /* Scanner */
  function handleScan(result: BarcodeScanningResult | string) {
    let scannedText = ''
    if (typeof result === 'string') {
      scannedText = result
    } else {
      scannedText = result.data
    }

    if (!scannedText) {
      switch (scannerTarget) {
        case 'ori':
          refDes.current?.focus()
          break
        case 'aco':
          refAco.current?.focus()
          break
      }
      return
    }

    switch (scannerTarget) {
      case 'des':
        handleScanDes(scannedText)
        break
      case 'aco':
        handleScanAco(scannedText)
        break
    }
  }

  function handleToogleScan(field: string) {
    setScannerTarget((prev) => (prev === field ? '' : field))
  }

  return (
    <Fragment>
      <Container
        title={'Transferir acondicionamento'}
        icon={
          <Icon
            color={theme.value.primaryText}
            name={'chevron-left'}
            size={30}
            onPress={handleGoBack}
          />
        }
      >
        <View style={styles.searchbar}>
          <Input
            onChangeText={handleChangeDes}
            onEndEditing={(e) => handleScanDes(e.nativeEvent.text)}
            placeholder={'Posição de destino'}
            ref={refDes}
            value={data.desbar}
          >
            {Boolean(data.desbar) && (
              <Fragment>
                <Icon
                  color={theme.value.primary}
                  name={'close'}
                  onPress={() => handleClearDes()}
                  size={30}
                />
              </Fragment>
            )}
            <View style={{ width: 10 }} />
            <Icon
              color={theme.value.primary}
              name={'barcode-scan'}
              onPress={handleToggleScanDes}
              size={30}
            />
          </Input>
          <Camera
            visible={scannerTarget === 'des'}
            onBarcodeScanned={handleScan}
          />
          <Input
            onChangeText={handleChangeAco}
            onEndEditing={(e) => handleScanAco(e.nativeEvent.text)}
            placeholder={'Acondicionamento'}
            ref={refAco}
            value={data.acobar}
          >
            {Boolean(data.acobar) && (
              <Fragment>
                <Icon
                  color={theme.value.primary}
                  name={'close'}
                  onPress={() => handleClearAco()}
                  size={30}
                />
              </Fragment>
            )}
            <View style={{ width: 10 }} />
            <Icon
              color={theme.value.primary}
              name={'barcode-scan'}
              onPress={handleToggleScanAco}
              size={30}
            />
          </Input>
          <Camera
            visible={scannerTarget === 'aco'}
            onBarcodeScanned={handleScan}
          />
        </View>
        <View style={styles.floatingButtonContainer}>
          <FloatingButton
            style={styles.floatingButtonItem}
            icon={
              <Icon
                color={theme.value.primaryText}
                name={'content-save'}
                size={30}
                suppressHighlighting
                onPress={handleSubmit}
              />
            }
          />
        </View>
      </Container>
    </Fragment>
  )
}
