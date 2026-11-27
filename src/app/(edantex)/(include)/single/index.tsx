import { Camera, Icon, View } from '@/components'
import { useProfile } from '@/contexts/profile'
import { useSound } from '@/contexts/sound'
import { useUser } from '@/contexts/user'
import { onScanAco } from '@/functions/aco'
import { onScanDes } from '@/functions/des'
import { toNumber } from '@/functions/index'
import { onScanMat } from '@/functions/mat'
import { Container, FloatingButton, Input, InputRef, alert, useTheme } from '@hproinformatica/hpro-components'
import { isNull } from '@hproinformatica/hpro-functions'
import type { BarcodeScanningResult } from 'expo-camera'
import { useFocusEffect, useRouter } from 'expo-router'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager } from 'react-native'
import { onCalcFields, onGoBack, onSubmit } from './events'
import { styles } from './styles'
import type { CalcFields } from './types'

export default function ScreenInclude() {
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
  const refAco = useRef<InputRef>(null)
  const refDes = useRef<InputRef>(null)
  const refMat = useRef<InputRef>(null)
  const refQtd = useRef<InputRef>(null)

  const tok = String(user.get('tok'))
  const emp = Number(user.get('emp'))
  const dep = Number(profile.get('dep'))

  /* Helpers */
  function triggerAcoFocus() {
    InteractionManager.runAfterInteractions(() => {
      setTimeout(() => refAco.current?.focus(), 0)
    })
  }

  function triggerDesFocus() {
    InteractionManager.runAfterInteractions(() => {
      setTimeout(() => refDes.current?.focus(), 0)
    })
  }

  function triggerMatFocus() {
    InteractionManager.runAfterInteractions(() => {
      setTimeout(() => refMat.current?.focus(), 0)
    })
  }

  function triggerQtdFocus() {
    InteractionManager.runAfterInteractions(() => {
      setTimeout(() => refQtd.current?.focus(), 0)
    })
  }

  useFocusEffect(
    useCallback(() => {
      handleProcess()
    }, []),
  )

  useEffect(() => {
    if (!!data.des && !!data.aco && !!data.mat && data.matpis === 'Individual')
      handleSubmit()
  }, [data])

  /* Actions */
  function handleClear(isSubmit: boolean = false) {
    if (isSubmit)
      return setData((prev) =>
        onCalcFields({
          ...prev,
          emp,
          bar: '',
          mat: 0,
          matbar: '',
          matpis: '',
          qtd: 0,
        }),
      )

    setData(
      onCalcFields({
        emp,
        aco: '',
        acobar: '',
        bar: '',
        des: 0,
        desbar: '',
        mat: 0,
        matbar: '',
        matpis: '',
        qtd: 0,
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
      if (isSubmit) {
        triggerMatFocus()
      } else {
        triggerDesFocus()
      }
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
      triggerDesFocus()
      return
    }

    if (!_data.aco) {
      await alert({
        title: 'Atenção',
        message: 'Informe o acondicionamento.',
      })
      triggerAcoFocus()
      return
    }

    if (!_data.mat) {
      await alert({
        title: 'Atenção',
        message: 'Informe o material.',
      })
      triggerMatFocus()
      return
    }

    if (!_data.qtd) {
      await alert({
        title: 'Atenção',
        message: 'Informe a quantidade.',
      })
      triggerQtdFocus()
      return
    }

    /*
    if (
      !(await confirm({
        title: 'Confirmação',
        message: `Deseja realmente incluir?`,
        negativeText: 'Cancelar',
        positiveText: 'Incluir',
      }))
    )
      return
    */

    // loading.setValue(true)
    try {
      if (
        !(await onSubmit({
          tok,
          emp,
          dep,
          loa: _data.des ?? 0,
          aco: _data.aco ?? '',
          mat: _data.mat ?? 0,
          qtd: _data.qtd ?? 0,
          bar: _data.bar ?? '',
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
        triggerDesFocus()
        return
      }
      await sound.success()

      if (Boolean(scannerTarget)) setScannerTarget('aco')

      triggerAcoFocus()

      setData((prev) =>
        onCalcFields({ ...prev, des: des.cod, desbar: des.sig || des.des }),
      )
    } finally {
      // loading.setValue(false)
    }
  }

  /* Packaging */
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
        triggerAcoFocus()
        return
      }
      await sound.success()

      if (Boolean(scannerTarget)) setScannerTarget('mat')

      triggerMatFocus()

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

  /* Material */
  function handleChangeMat(value: string) {
    setData((prev) =>
      onCalcFields({
        ...prev,
        bar: '',
        mat: 0,
        matbar: value,
        matpis: value === '' ? '' : prev.matpis,
        qtd: value === '' ? 0 : prev.qtd,
      }),
    )
  }

  function handleClearMat() {
    handleChangeMat('')
  }

  function handleToggleScanMat() {
    handleToogleScan('mat')
  }

  async function handleScanMat(result?: BarcodeScanningResult | string) {
    if (Boolean(data.mat)) return

    let scannedText = ''
    if (typeof result === 'string') {
      scannedText = result
    } else {
      scannedText = result?.data ? result.data : data.matbar ?? ''
    }

    const bar = onCalcFields({
      ...data,
      matbar: scannedText,
    }).matbar ?? ''

    if (bar === '') return

    // loading.setValue(true)
    try {
      const mat = await onScanMat({ tok, emp, dep, bar })
      if (isNull(mat)) {
        await sound.fail()
        handleClearMat()
        triggerMatFocus()
        return
      }

      await sound.success()
      if (Boolean(scannerTarget)) setScannerTarget('')

      if (mat.matpis === 'Digitação') triggerQtdFocus()

      setData((prev) =>
        onCalcFields({
          ...prev,
          bar: mat.bar,
          mat: mat.mat,
          matbar: mat.matdes,
          matpis: mat.matpis,
          qtd: mat.matpis === 'Individual' ? mat.qtd || 1 : undefined,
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
        case 'des':
          triggerDesFocus()
          break
        case 'aco':
          triggerAcoFocus()
          break
        case 'mat':
          triggerMatFocus()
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
      case 'mat':
        handleScanMat(scannedText)
        break
    }
  }

  function handleToogleScan(field: string) {
    setScannerTarget((prev) => (prev === field ? '' : field))
  }

  /* Quantity */
  function handleChangeQtd(value: string) {
    const qtd = toNumber(value)
    setData((prev) => ({
      ...prev,
      _qtd: qtd === 0 ? '' : value,
      qtd,
    }))
  }

  function handleClearQtd() {
    handleChangeQtd('')
  }

  function handleFormatQtd(value: string) {
    const data = onCalcFields({
      qtd: toNumber(value),
    })
    setData((prev) =>
      onCalcFields({
        ...prev,
        qtd: data.qtd,
      }),
    )
    return data._qtd ?? ''
  }

  const isRol = data.matpis === 'Individual'

  return (
    <Fragment>
      <Container
        title={'Inclusão de material'}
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
          <Input
            onChangeText={handleChangeMat}
            onEndEditing={(e) => handleScanMat(e.nativeEvent.text)}
            placeholder={'Material'}
            ref={refMat}
            value={data.matbar}
          >
            {Boolean(data.matbar) && (
              <Fragment>
                <Icon
                  color={theme.value.primary}
                  name={'close'}
                  onPress={() => handleClearMat()}
                  size={30}
                />
              </Fragment>
            )}
            <View style={{ width: 10 }} />
            <Icon
              color={theme.value.primary}
              name={'barcode-scan'}
              onPress={handleToggleScanMat}
              size={30}
            />
          </Input>
          <Camera
            visible={scannerTarget === 'mat'}
            onBarcodeScanned={handleScan}
          />
          <Input
            disabled={isRol}
            keyboardType={'numeric'}
            onChangeText={handleChangeQtd}
            onFormat={handleFormatQtd}
            placeholder={'Quantidade'}
            ref={refQtd}
            value={data._qtd}
          >
            {!isRol && (
              <Icon
                color={theme.value.primary}
                name={'close'}
                onPress={() => handleClearQtd()}
                size={30}
              />
            )}
          </Input>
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
