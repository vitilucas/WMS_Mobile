import { barcodeToString } from '@/components'
import { useLoading } from '@/contexts/loading'
import { useProfile } from '@/contexts/profile'
import { useSound } from '@/contexts/sound'
import { useUser } from '@/contexts/user'
import { onScanLoa } from '@/functions/loa'
import type { InputRef } from '@hproinformatica/hpro-components'
import { alert } from '@hproinformatica/hpro-components'
import { isNothing, isNull } from '@hproinformatica/hpro-functions'
import { DrawerActions } from '@react-navigation/native'
import type { BarcodeScanningResult } from 'expo-camera'
import { useFocusEffect, useNavigation } from 'expo-router'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { GestureResponderEvent } from 'react-native'
import { InteractionManager } from 'react-native'
import { onCalcFilters, onProcess } from './events'
import type { CalcFields, CalcFilters } from './types'
import { Filter } from './types'
import PositionView from './view'

export default function PositionScreen() {

  /* Contexts */
  const loading = useLoading()
  const navigation = useNavigation()
  const profile = useProfile()
  const sound = useSound()
  const user = useUser()

  /* States */
  const [data, setData] = useState<CalcFields[]>([])
  const [filter, setFilter] = useState<CalcFilters>(onCalcFilters({}))
  const [title, setTitle] = useState<string>('')
  const [scannerTarget, setScanner] = useState<Filter | null>(null)

  /* Refs */
  const refsFilter = useRef<Record<Filter, InputRef | null>>({
    [Filter.LOA]: null
  })

  /* Constants */
  const TOK = String(user.get('tok'))
  const EMP = Number(user.get('emp'))
  const DEP = Number(profile.get('dep'))

  useFocusEffect(
    useCallback(() => {
      setFilter(onCalcFilters({}))
      setTitle('')
      setData([])
      setScanner(null)
      handleFocusFilter(Filter.LOA)
    }, [])
  )

  useEffect(() => {
    if (Boolean(title))
      handleProcess()
    else
      setData([])
  }, [title])

  async function handleProcess() {
    if (!filter.loa) {
      await alert({
        title: 'Atenção',
        message: 'Informe a posição',
      })
      handleFocusFilter(Filter.LOA)
      return
    }

    loading.setValue(true)
    try {
      const result = await onProcess({
        tok: TOK,
        emp: EMP,
        dep: DEP,
        loa: filter.loa
      })
      if (isNothing(result)) {
        return
      }

      setData(result)

      handleFocusFilter(Filter.LOA)
    } finally {
      loading.setValue(false)
    }
  }

  /* Change */
  function handleChangeFilterLoa(value: string) {
    setFilter((prev) =>
      onCalcFilters({
        ...prev,
        loa: 0,
        loabar: value
      })
    )
  }

  function handleChangeFilter(field: Filter, value: string) {
    switch (field) {
      case Filter.LOA:
        handleChangeFilterLoa(value)
    }
  }

  /* Clear */
  function handleClearFilter(field: Filter) {
    switch (field) {
      case Filter.LOA:
        handleChangeFilterLoa('')
        break
    }
  }

  function handleScanFilter(field: Filter, result: BarcodeScanningResult | string) {
    const scannedText = barcodeToString(result)

    switch (field) {
      case Filter.LOA:
        handleScanFilterLoa(scannedText)
        break
    }
  }

  async function handleScanFilterLoa(scannedText: string) {
    const {
      loabar: bar = ''
    } = onCalcFilters({
      ...data,
      loabar: scannedText
    })

    if (!bar) {
      return
    }

    loading.setValue(true)
    try {
      const loa = await onScanLoa({
        tok: TOK,
        emp: EMP,
        dep: DEP,
        bar
      })
      if (isNull(loa)) {
        await sound.fail()
        handleClearFilter(Filter.LOA)
        handleFocusFilter(Filter.LOA)
        return
      }
      await sound.success()

      triggerFocusNextScanner()

      setFilter((prev) => onCalcFilters({
        ...prev,
        loa: loa.cod,
        loabar: ''
      }))
      setTitle(loa.sig)
    } finally {
      loading.setValue(false)
    }
  }

  function triggerFocusNextScanner() {
    switch (scannerTarget) {
      case Filter.LOA:
        setScanner(null)
        break
    }
  }

  function handleChangeScanner(field: Filter) {
    setScanner((prev) => {
      if (prev === field) {
        return null
      }

      handleFocusFilter(Filter.LOA)
      return field
    })
  }

  /* Focus */
  function handleFocusFilter(field: Filter) {
    const ref = refsFilter.current[field]
    if (!ref) {
      return
    }

    InteractionManager.runAfterInteractions(() => {
      setTimeout(() => ref.focus(), 0)
    })
  }

  function onPressMenu(_event: GestureResponderEvent) {
    navigation.dispatch(DrawerActions.toggleDrawer())
  }

  const memorizedData = useMemo(() => {
    return data
      .filter((item) => item.sal > 0)
  }, [data])

  return (
    <PositionView
      title={title}
      filter={filter}
      scanner={scannerTarget}
      data={memorizedData}
      refsFilter={refsFilter}
      onProcess={handleProcess}
      onChangeScanner={handleChangeScanner}
      onClearFilter={handleClearFilter}
      onChangeFilter={handleChangeFilter}
      onScanFilter={handleScanFilter}
      onPressMenu={onPressMenu}
    />
  )
}
