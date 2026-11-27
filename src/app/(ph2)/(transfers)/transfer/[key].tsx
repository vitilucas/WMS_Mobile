import { Camera, Icon, Text, View } from '@/components'
import { useSound } from '@/contexts/sound'
import { useUser } from '@/contexts/user'
import { onScanDes } from '@/functions/des'
import { toNumber } from '@/functions/index'
import { onScanRol } from '@/functions/rol'
import { Button, Container, FloatingButton, Input, InputRef, alert, confirm, useTheme } from '@hproinformatica/hpro-components'
import { isBoolean, isNull } from '@hproinformatica/hpro-functions'
import type { BarcodeScanningResult } from 'expo-camera'
import { useFocusEffect, useGlobalSearchParams, useRouter } from 'expo-router'
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { Keyboard, Modal, ScrollView } from 'react-native'
import { DataTable } from 'react-native-paper'
import { onCalcFields, onCreate, onDelete, onGoBack, onProcess, onUpdate } from './events'
import { styles } from './styles'
import type { CalcFields, CalcFieldsLii } from './types'

export default function ScreenStock() {

  /* Router */
  const params = useGlobalSearchParams()

  /* Contexts */
  const router = useRouter()
  const sound = useSound()
  const theme = useTheme()
  const user = useUser()

  /* States */
  const [scannerTarget, setScannerTarget] = useState<string>('')
  const [data, setData] = useState<CalcFields>(onCalcFields({}))
  const [items, setItems] = useState<CalcFieldsLii[]>([])
  const [isMarked, setIsMarked] = useState<boolean>(false)
  const [isModal, setIsModal] = useState<boolean>(false)
  const [isTools, setIsTools] = useState<boolean>(false)
  const [isInfos, setIsInfos] = useState<boolean>(__DEV__)

  /* Refs */
  const refDes = useRef<InputRef>(null)
  // const refMat = useRef<InputRef>(null)
  // const refOri = useRef<InputRef>(null)
  const refQtd = useRef<InputRef>(null)
  const refRol = useRef<InputRef>(null)

  const tok = String(user.get('tok'))
  const emp = Number(params.emp)
  const dep = Number(params.dep)
  const num = String(params.num)

  useFocusEffect(
    useCallback(() => {
      handleProcess()
    }, [params]),
  )

  useEffect(() => {
    if (Boolean(data.ori) && Boolean(data.mat) && data.matpis === 'Individual')
      handleCreate()
  }, [data])

  /* Actions */
  function handleClear() {
    handleClearRol()
    setIsTools(false)
    setIsMarked(false)
    setIsModal(false)
    setItems([])
    setScannerTarget('')
  }

  async function handleCreate() {
    const _data = onCalcFields(data)
    if (!_data.ori) {
      await alert({
        title: 'Atenção',
        message: 'Informe a origem.',
      })
      // refOri.current?.focus()
      return
    }

    if (!_data.mat) {
      await alert({
        title: 'Atenção',
        message: 'Informe o material.',
      })
      // refMat.current?.focus()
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

    if (
      !(await confirm({
        title: 'Confirmação',
        message: `Deseja realmente incluir?`,
        negativeText: 'Cancelar',
        positiveText: 'Incluir',
      }))
    )
      return

    // loading.setValue(true)
    try {
      if (
        !(await onCreate({
          tok,
          emp,
          dep,
          num,
          rol: _data.rolbar ?? '',
          ori: _data.ori ?? 0,
          mat: _data.mat ?? 0,
          qtd: _data.qtd ?? 0,
        }))
      )
        return
      await handleProcess()
    } finally {
      // loading.setValue(false)
    }
  }

  async function handleDelete() {
    const _items = items.filter((item) => item._selected)
    if (_items.length === 0)
      return await alert({
        title: 'Atenção',
        message: 'Selecione pelo menos um item.',
      })

    // loading.setValue(true)
    try {
      if (
        !(await onDelete({
          tok,
          emp,
          dep,
          num,
          items: JSON.stringify(_items),
        }))
      )
        return
      await handleProcess()
    } finally {
      // loading.setValue(false)
    }
  }

  async function handleGoBack() {
    if (await onGoBack()) {
      router.back()
    }
  }

  async function handleProcess() {
    // loading.setValue(true)
    try {
      refRol.current?.focus()
      handleClear()
      const _data = await onProcess({ tok, emp, dep, num })
      if (isNull(_data)) return
      setItems(_data)
    } finally {
      // loading.setValue(false)
    }
  }

  async function handleUpdate() {
    const _items = items.filter((item) => item._selected)
    if (_items.length === 0)
      return await alert({
        title: 'Atenção',
        message: 'Selecione pelo menos um item.',
      })

    const _data = onCalcFields(data)
    if (!_data.des) {
      await alert({
        title: 'Atenção',
        message: 'Informe o destino.',
      })
      refDes.current?.focus()
      return
    }

    if (
      !(await confirm({
        title: 'Confirmação',
        message: `Deseja realmente alterar?`,
        negativeText: 'Cancelar',
        positiveText: 'Alterar',
      }))
    )
      return

    // loading.setValue(true)
    try {
      if (
        !(await onUpdate({
          tok,
          emp,
          dep,
          num,
          des: _data.des ?? 0,
          items: JSON.stringify(_items),
        }))
      )
        return
      await handleProcess()
    } finally {
      // loading.setValue(false)
    }
  }

  /* Destinatition */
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

      if (Boolean(scannerTarget)) setScannerTarget('')

      setData((prev) =>
        onCalcFields({ ...prev, des: des.cod, desbar: des.sig }),
      )
    } finally {
      // loading.setValue(false)
    }
  }

  /* Origin */
  function handleChangeOri(value: string) {
    setData((prev) =>
      onCalcFields({
        ...prev,
        ori: 0,
        oribar: value,
      }),
    )
  }

  function handleClearOri() {
    handleChangeOri('')
  }

  /* Material */
  function handleChangeMat(value: string) {
    setData((prev) =>
      onCalcFields({
        ...prev,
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

  /* Rol */
  function handleChangeRol(value: string) {
    setData((prev) =>
      onCalcFields({
        ...prev,
        // rol: 0,
        rolbar: value,
      }),
    )
  }

  function handleClearRol() {
    refRol.current?.clear()
    handleChangeRol('')
    handleClearOri()
    handleClearMat()
    handleClearQtd()
  }

  function handleToggleScanRol() {
    handleToogleScan('rol')
  }

  async function handleScanRol(result?: BarcodeScanningResult | string) {
    let scannedText = ''
    if (typeof result === 'string') {
      scannedText = result
    } else {
      scannedText = result?.data ? result.data : data.rolbar ?? ''
    }

    const bar = onCalcFields({
      ...data,
      rolbar: scannedText,
    }).rolbar ?? ''

    if (bar === '') return

    // loading.setValue(true)
    try {
      const rol = await onScanRol({ tok, emp, dep, bar })
      if (isNull(rol)) {
        await sound.fail()
        handleClearRol()
        return refRol.current?.focus()
      }
      await sound.success()

      if (Boolean(scannerTarget)) setScannerTarget('')

      if (rol.matpis === 'Digitação')
        refQtd.current?.focus()

      setData((prev) =>
        onCalcFields({
          ...prev,
          rolbar: rol.eti,
          ori: rol.dep,
          oribar: rol.depdes,
          mat: rol.mat,
          matbar: rol.matdes,
          qtd: rol.matpis === 'Individual' ? rol.qtd || 1 : undefined,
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
      switch (scannerTarget) {
        case 'des':
          refDes.current?.focus()
          break
        case 'rol':
          refRol.current?.focus()
          break
      }
      return
    }

    switch (scannerTarget) {
      case 'des':
        await handleScanDes(scannedText)
        break
      case 'rol':
        await handleScanRol(scannedText)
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

  /* Mark */
  function handleMark(
    callback: (item: CalcFieldsLii, selected: boolean) => boolean | undefined,
  ) {
    setItems((prev) => {
      const _prev = [...prev]
      for (const i of _prev) {
        const sel = callback(i, i._selected ?? false)
        if (isBoolean(sel)) i._selected = sel
      }
      return _prev
    })
  }

  function handleMarkToggleAll() {
    setIsMarked((prev) => {
      const _prev = !prev
      handleMark(() => _prev)
      return _prev
    })
  }

  function handleMarkToggleOne(item: CalcFieldsLii) {
    handleMark((i, selected) => (i.seq === item.seq ? !selected : undefined))
  }

  /* Modal */
  function handleOpenTools() {
    setIsTools((prev) => !prev)
  }

  function handleToggleModalDes() {
    setIsModal((prev) => !prev)
  }

  function handleCloseDes() {
    handleToggleModalDes()
  }

  const isRol = data.matpis === 'Individual'

  return (
    <Fragment>
      <Container
        title={'Lista de transferência'}
        icon={
          <Icon
            color={theme.value.primaryText}
            name={'chevron-left'}
            size={30}
            onPress={handleGoBack}
          />
        }
        actions={[
          <Icon
            color={theme.value.primaryText}
            name={isInfos ? 'information' : 'information-off'}
            onPress={() => {
              setIsInfos((prev) => !prev)
            }}
            size={30}
          />,
          <Icon
            color={theme.value.primaryText}
            name={'keyboard'}
            onPress={Keyboard.dismiss}
            size={30}
          />
        ]}
      >
        <View style={styles.searchbar}>
          <Input
            // onChangeText={handleChangeRol}
            onEndEditing={(event) => handleScanRol(event.nativeEvent.text)}
            placeholder={'Código de barras'}
            ref={refRol}
          // value={data._rolbar}
          >
            {Boolean(data.rolbar) && (
              <Fragment>
                <Icon
                  color={theme.value.primary}
                  name={'close'}
                  onPress={() => handleClearRol()}
                  size={30}
                />
              </Fragment>
            )}
            <View style={{ width: 10 }} />
            <Icon
              color={theme.value.primary}
              name={'barcode-scan'}
              onPress={handleToggleScanRol}
              size={30}
            />
          </Input>
          <Camera
            visible={scannerTarget === 'rol'}
            onBarcodeScanned={handleScan}
          />
          {isInfos && (
            <Fragment>
              <Input
                disabled
                placeholder={'Posição de origem'}
                value={data.oribar}
              />
              <Input
                disabled
                placeholder={'Material'}
                value={data.matbar}
              />
            </Fragment>
          )}
          <Input
            disabled={isRol}
            onChangeText={handleChangeQtd}
            onFormat={handleFormatQtd}
            keyboardType={'numeric'}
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
          <Button onPress={handleCreate}>
            <Text
              style={{
                color: theme.value.primaryText,
              }}
            >
              {'Adicionar'}
            </Text>
            <Icon
              color={theme.value.primaryText}
              name={'plus'}
              size={30}
            />
          </Button>
        </View>
        <ScrollView
          horizontal
          keyboardShouldPersistTaps={'always'}
          showsHorizontalScrollIndicator>
          <DataTable>
            <DataTable.Header>
              <DataTable.Title
                numeric
                style={{ width: 60 }}>
                {'Material'}
              </DataTable.Title>
              <DataTable.Title
                numeric
                style={{ width: 60 }}>
                {'Seq.'}
              </DataTable.Title>
              <DataTable.Title
                numeric
                style={{ width: 100 }}>
                {'Origem'}
              </DataTable.Title>
              <DataTable.Title
                numeric
                style={{ width: 100 }}>
                {'Destino'}
              </DataTable.Title>
              <DataTable.Title
                numeric
                style={{ width: 120 }}>
                {'Qtd.'}
              </DataTable.Title>
            </DataTable.Header>
            <ScrollView
              scrollEnabled
              showsVerticalScrollIndicator>
              {items.map((item, index) => (
                <DataTable.Row
                  key={index}
                  style={{
                    backgroundColor: item._selected
                      ? theme.value.selected
                      : theme.value.background,
                  }}
                  onLongPress={() => handleMarkToggleOne(item)}
                >
                  <DataTable.Cell
                    numeric
                    style={{ width: 60 }}>
                    {item._mat}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={{ width: 60 }}>
                    {item._seq}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={{ width: 100 }}>
                    {item._ori}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={{ width: 100 }}>
                    {item._des}
                  </DataTable.Cell>
                  <DataTable.Cell
                    numeric
                    style={{ width: 120 }}>
                    {item._qtd}
                  </DataTable.Cell>
                </DataTable.Row>
              ))}
            </ScrollView>
          </DataTable>
        </ScrollView>
        <View style={styles.floatingButtonContainer}>
          {isTools && (
            <Fragment>
              <FloatingButton
                style={styles.floatingButtonItem}
                icon={
                  <Icon
                    color={theme.value.primaryText}
                    name={'restore'}
                    size={30}
                    suppressHighlighting
                    onPress={handleProcess}
                  />
                }
              />
              <FloatingButton
                style={styles.floatingButtonItem}
                icon={
                  <Icon
                    color={theme.value.primaryText}
                    name={
                      isMarked
                        ? 'checkbox-blank-circle-outline'
                        : 'checkbox-marked-circle-outline'
                    }
                    size={30}
                    suppressHighlighting
                    onPress={handleMarkToggleAll}
                  />
                }
              />
              <FloatingButton
                style={styles.floatingButtonItem}
                icon={
                  <Icon
                    color={theme.value.primaryText}
                    name={'barcode-scan'}
                    size={30}
                    suppressHighlighting
                    onPress={handleToggleModalDes}
                  />
                }
              />
              <FloatingButton
                style={styles.floatingButtonItem}
                icon={
                  <Icon
                    color={theme.value.primaryText}
                    name={'delete'}
                    size={30}
                    suppressHighlighting
                    onPress={handleDelete}
                  />
                }
              />
            </Fragment>
          )}
          <FloatingButton
            style={styles.floatingButtonItem}
            icon={
              <Icon
                color={theme.value.primaryText}
                name={isTools ? 'close' : 'dots-vertical'}
                size={30}
                suppressHighlighting
                onPress={handleOpenTools}
              />
            }
          />
        </View>
        <Modal
          transparent
          visible={isModal}
        >
          <View style={{
            ...styles.modal,
            backgroundColor: theme.value.background,
          }}>
            <View
              style={{
                ...styles.dialog,
                backgroundColor: theme.value.background,
              }}
            >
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
              <Button onPress={handleUpdate}>
                <Text
                  style={{
                    color: theme.value.primaryText,
                  }}
                >
                  {'Confirmar'}
                </Text>
              </Button>
              <Button onPress={handleCloseDes}>
                <Text
                  style={{
                    color: theme.value.primaryText,
                  }}
                >
                  {'Cancelar'}
                </Text>
              </Button>
            </View>
          </View>
        </Modal>
      </Container>
    </Fragment>
  )
}
