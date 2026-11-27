import { Camera, Icon, Text, View } from '@/components'
import { useLoading } from '@/contexts/loading'
import { useProfile } from '@/contexts/profile'
import { useSound } from '@/contexts/sound'
import { useUser } from '@/contexts/user'
import { toNumber } from '@/functions'
import { onScanMat } from '@/functions/mat'
import {
  Container,
  FloatingButton,
  Input,
  InputRef,
  alert,
  useColors,
  useTheme,
} from '@hproinformatica/hpro-components'
import { isNull, post } from '@hproinformatica/hpro-functions'
import { BarcodeScanningResult } from 'expo-camera'
import { router, useFocusEffect, useGlobalSearchParams } from 'expo-router'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { ScrollView } from 'react-native'
import { onCalcFields } from './events'
import { styles } from './styles'
import type { CalcFields, RequestData } from './types'

export default () => {
  const params = useGlobalSearchParams()

  /* Contexts */
  const colors = useColors()
  const loading = useLoading()
  const profile = useProfile()
  const sound = useSound()
  const theme = useTheme()
  const user = useUser()

  const tok = String(user.get('tok'))
  const emp = Number(params.emp)
  const dep = Number(params.dep)
  const num = Number(params.num)
  const loa = Number(params.key)
  const qtdsep = String(params.qtdsep)

  const refMat = useRef<InputRef>(null)
  const refQtd = useRef<InputRef>(null)

  const [data, setData] = useState<CalcFields>({} as CalcFields)
  const [request, setRequest] = useState<RequestData | null>(null)
  const [visible, setVisible] = useState<boolean>(false)

  useFocusEffect(
    useCallback(() => {
      handleProcess()
    }, []),
  )

  useEffect(() => {
    if (!!data.qtd && !!data.mat && data.matpis === 'Individual')
      handleSubmit()
  }, [data])

  async function handleSubmit() {
    const _data = onCalcFields(data)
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

    // loading.setValue(true)
    try {
      const response = await post('$request_add', {
        tok,
        emp,
        dep,
        loa,
        num,
        mat: _data.mat ?? 0,
        qtd: _data.qtd ?? 0,
        bar: _data.bar ?? '',
      })

      if (!response.success) {
        return await alert({
          title: 'Atenção',
          message: response.message
        })
      }

      router.back()
    } finally {
      // loading.setValue(false)
    }
  }

  async function handleDelete() {
    if (isNull(data.mat) || isNull(data.qtd)) return

    loading.setValue(true)
    try {
      const response = await post('$request_remove', {
        tok,
        emp,
        dep,
        num,
        loa,
      })
      if (!response.success)
        return alert({
          title: 'Atenção',
          message: response.message
        })

      router.back()
    } finally {
      loading.setValue(false)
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

      if (mat.mat !== Number(request?.mat)) {
        await sound.fail()
        setData({ ...data, matbar: '' })
        await alert({
          title: 'Atenção',
          message: 'Material informado não corresponde ao material solicitado!',
        })
        refMat.current?.focus()
        return
      }

      await sound.success()

      if (mat.matpis === 'Digitação') refQtd.current?.focus()

      setData((prev) =>
        onCalcFields({
          ...prev,
          bar: mat.bar,
          mat: mat.mat,
          matdes: mat.matdes,
          matpis: mat.matpis,
          qtd: mat.matpis === 'Individual' ? mat.qtd || 1 : 0,
        }),
      )

    } finally {
      // loading.setValue(false)
    }
  }

  /* Scanner */
  async function handleScan(result: BarcodeScanningResult | string) {
    let scannedText = ''
    if (typeof result === 'string') {
      scannedText = result
    } else {
      scannedText = result.data
    }

    if (!scannedText) {
      refMat.current?.focus()
      return
    }

    await handleScanMat(scannedText)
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
      qtd: toNumber(value)
    })
    setData((prev) =>
      onCalcFields({
        ...prev,
        qtd: data.qtd,
      }),
    )
    return data._qtd ?? ''
  }

  async function handleProcess() {
    loading.setValue(true)
    try {
      refMat.current?.focus()
      const response = await post<RequestData>('$request_get', {
        tok,
        emp,
        num,
        loa,
      })
      if (!response.success) {
        alert({ title: 'Atenção', message: response.message })
        router.back()
        return
      }
      setRequest(response.content)
    } finally {
      loading.setValue(false)
    }
  }

  const quantityRequested = Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
  }).format(Number(request?.qtd ?? 0))

  const disabled = quantityRequested === qtdsep || !Boolean(request?._loa)

  return (
    <Fragment>
      <Container
        title='Separação'
        icon={
          <Icon
            color={theme.value.primaryText}
            name={'arrow-left'}
            size={30}
            onPress={() => {
              router.back()
            }}
          />
        }
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps={'handled'}
          style={styles.scroll}
        >
          <View
            style={{
              ...styles.depositContainer,
              backgroundColor: theme.value.secondary,
            }}
          >
            <Text style={styles.depositText}>
              {`${profile.get('depdes').toUpperCase()} - POS. ${loa}`}
            </Text>
            <Text style={{ ...styles.depositText, fontSize: 16 }}>
              {request?._loa}
            </Text>
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.textTitle}>SOL. {request?._num}</Text>
            <Text style={{ fontSize: 16 }}>
              {[request?.sol, request?.solnom].join(' - ')}
            </Text>
            <View style={styles.textSeparator} />
            <View style={styles.textArea}>
              <Text style={{ fontWeight: 'bold' }}>
                {[request?.mat, request?.matdes].join(' - ')}
              </Text>
            </View>
            <View style={styles.textSeparator} />
            <View style={styles.textArea}>
              <Text style={{ fontWeight: 'bold', fontSize: 18 }}>
                SOLICITADO: {quantityRequested}
              </Text>
              <Text style={{ fontWeight: 'bold', fontSize: 18 }}>
                SEPARADO: {qtdsep}
              </Text>
            </View>
          </View>
          <View style={styles.fieldsContainer}>
            <Input
              onChangeText={(text) => setData({ ...data, matbar: text })}
              onEndEditing={(e) => handleScanMat(e.nativeEvent.text)}
              // disabled={disabled}
              placeholder={'Material'}
              ref={refMat}
              value={data.matbar}
            >
              {Boolean(data.matbar) && (
                <Fragment>
                  <Icon
                    color={theme.value.primary}
                    name={'close'}
                    onPress={() => setData({ ...data, matbar: '' })}
                    size={30}
                  />
                </Fragment>
              )}
              <View style={{ width: 10 }} />
              {!disabled && (
                <Icon
                  color={theme.value.primary}
                  name={'barcode-scan'}
                  onPress={() => setVisible(!visible)}
                  size={30}
                />
              )}
            </Input>
            <Camera
              visible={visible}
              onBarcodeScanned={handleScan}
            />
            <Input
              // disabled={disabled}
              onChangeText={handleChangeQtd}
              onFormat={handleFormatQtd}
              keyboardType={'numeric'}
              placeholder={'Quantidade'}
              ref={refQtd}
              value={data?._qtd}
            >
              {data?._qtd && (
                <Icon
                  color={theme.value.primary}
                  name={'close'}
                  onPress={() => handleClearQtd()}
                  size={30}
                />
              )}
            </Input>
          </View>
        </ScrollView>
        <View
          pointerEvents={'box-none'}
          style={styles.floatingButtonContainer}
        >
          {!disabled && (
            <FloatingButton
              style={styles.floatingButtonItem}
              onPress={handleSubmit}
              icon={
                <Icon
                  color={'white'}
                  name={'content-save-check'}
                  size={30}
                />
              }
            />
          )}
          <FloatingButton
            style={styles.floatingButtonItem}
            onPress={handleDelete}
            icon={
              <Icon
                color={'white'}
                name={'trash-can'}
                size={30}
              />
            }
          />
        </View>
      </Container>
    </Fragment>
  )
}
