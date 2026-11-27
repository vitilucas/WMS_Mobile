import { Camera, Icon, View } from '@/components'
import { useProfile } from '@/contexts/profile'
import { useSound } from '@/contexts/sound'
import { useUser } from '@/contexts/user'
import { onScanDes } from '@/functions/des'
import { toNumber } from '@/functions/index'
import { onScanMat } from '@/functions/mat'
import { Container, FloatingButton, Input, InputRef, alert, useTheme } from '@hproinformatica/hpro-components'
import { isNull } from '@hproinformatica/hpro-functions'
import type { BarcodeScanningResult } from 'expo-camera'
import { useFocusEffect, useRouter } from 'expo-router'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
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
  const refDes = useRef<InputRef>(null)
  const refMat = useRef<InputRef>(null)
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
    if (!!data.des && !!data.mat && data.matpis === 'Individual')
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
        refMat.current?.focus()
      } else {
        refDes.current?.focus()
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
      refDes.current?.focus()
      return
    }

    if (!_data.mat) {
      await alert({
        title: 'Atenção',
        message: 'Informe o material.',
      })
      refMat.current?.focus()
      return
    }

    if (!_data.qtd) {
      await alert({
        title: 'Atenção',
        message: 'Informe a quantidade.',
      })
      refQtd.current?.focus()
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
        return refDes.current?.focus()
      }
      await sound.success()

      if (Boolean(scannerTarget)) setScannerTarget('mat')

      refMat.current?.focus()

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
        return refMat.current?.focus()
      }

      await sound.success()
      if (Boolean(scannerTarget)) setScannerTarget('')

      if (mat.matpis === 'Digitação') refQtd.current?.focus()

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
        case 'ori':
          refDes.current?.focus()
          break
        case 'mat':
          refMat.current?.focus()
          break
      }
      return
    }

    switch (scannerTarget) {
      case 'des':
        handleScanDes(scannedText)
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
        title={'Inclusão de posição'}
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
