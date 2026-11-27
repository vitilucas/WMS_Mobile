import { HMAT } from '@/@types'
import { barcodeToString } from '@/components'
import { useLoading } from '@/contexts/loading'
import { useProfile } from '@/contexts/profile'
import { useSound } from '@/contexts/sound'
import { useUser } from '@/contexts/user'
import { onScanMat } from '@/functions/mat'
import { onRequestMat } from '@/functions/search/material'
import { InputRef, alert } from '@hproinformatica/hpro-components'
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
import MaterialView from './view'

export default function MaterialScreen() {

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
    [Filter.MAT]: null
  })

  const TOK = String(user.get('tok'))
  const EMP = Number(user.get('emp'))
  const DEP = Number(profile.get('dep'))

  useFocusEffect(
    useCallback(() => {
      setFilter(onCalcFilters({}))
      setTitle('')
      setData([])
      setScanner(null)
      handleFocusFilter(Filter.MAT)
    }, []),
  )

  useEffect(() => {
    if (Boolean(title))
      handleProcess()
    else
      setData([])
  }, [title])

  async function handleProcess() {
    if (!filter.mat) {
      await alert({
        title: 'Atenção',
        message: 'Informe o material',
      })
      handleFocusFilter(Filter.MAT)
      return
    }

    loading.setValue(true)
    try {
      const result = await onProcess({
        tok: TOK,
        emp: EMP,
        dep: DEP,
        mat: filter.mat
      })
      if (isNothing(result)) {
        return
      }

      setData(result)

      handleFocusFilter(Filter.MAT)
    } finally {
      loading.setValue(false)
    }
  }

  /* Material */
  function handleChangeFilterMat(value: string) {
    setFilter((prev) =>
      onCalcFilters({
        ...prev,
        mat: 0,
        matdes: value
      })
    )
  }

  function handleChangeFilter(field: Filter, value: string) {
    switch (field) {
      case Filter.MAT:
        return handleChangeFilterMat(value)
    }
  }

  /* Clear */
  async function handleClearFilter(field: Filter) {
    switch (field) {
      case Filter.MAT:
        return handleChangeFilterMat('')
    }
  }

  async function handleScanFilter(field: Filter, result: BarcodeScanningResult | string) {
    const scannedText = barcodeToString(result)

    loading.setValue(true)
    try {
      switch (field) {
        case Filter.MAT:
          return await handleScanFilterMat(scannedText)
      }
    } finally {
      loading.setValue(false)
    }
  }

  async function handleScanFilterMat(scannedText: string) {
    const {
      matdes: bar = ''
    } = onCalcFilters({
      ...data,
      matdes: scannedText
    })

    if (bar === '') {
      return
    }

    const mat = await onScanMat({
      tok: TOK,
      emp: EMP,
      dep: DEP,
      bar,
      mat: 'Sim'
    })
    if (isNull(mat)) {
      await sound.fail()
      handleClearFilter(Filter.MAT)
      handleFocusFilter(Filter.MAT)
      return
    }
    await sound.success()

    triggerFocusNextScanner()

    setFilter((prev) => onCalcFilters({
      ...prev,
      mat: mat.mat,
      matdes: ''
    }))
    setTitle(mat.matdes)
  }

  function triggerFocusNextScanner() {
    switch (scannerTarget) {
      case Filter.MAT:
        return setScanner(null)
    }
  }

  function handleChangeScanner(field: Filter) {
    setScanner((prev) => {
      if (prev === field) {
        return null
      }

      handleFocusFilter(Filter.MAT)
      return field
    })
  }

  /* Request */
  async function handleRequestMat() {
    const _user = await user.load()
    if (_user) {
      return await onRequestMat(_user)
    }
    return []
  }

  async function handleRequestFilter(field: Filter) {
    loading.setValue(true)
    try {
      switch (field) {
        case Filter.MAT:
          return await handleRequestMat()
      }
    } finally {
      loading.setValue(false)
    }
  }

  /* Select */
  function handleSelectFilterMat(item: HMAT) {
    return handleScanFilter(Filter.MAT, item.cod.toString())
  }

  async function handleSelectFilter(field: Filter, item: HMAT) {
    switch (field) {
      case Filter.MAT:
        return await handleSelectFilterMat(item)
    }
  }

  /* Valid */
  async function handleValidFilterMat(value: string): Promise<HMAT | null> {
    const {
      matdes: bar = ''
    } = onCalcFilters({
      ...data,
      matdes: value
    })

    if (bar === '') {
      return null
    }

    const mat = await onScanMat({
      tok: TOK,
      emp: EMP,
      dep: DEP,
      bar,
      mat: 'Sim'
    })
    if (isNull(mat)) {
      handleFocusFilter(Filter.MAT)
      return null
    }

    return {
      cod: mat.mat,
      des: mat.matdes
    }
  }

  async function handleValidFilter(field: Filter, value: string) {
    loading.setValue(true)
    try {
      switch (field) {
        case Filter.MAT:
          return await handleValidFilterMat(value)
      }
    } finally {
      loading.setValue(false)
    }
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
    <MaterialView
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
      onRequestFilter={handleRequestFilter}
      onSelectFilter={handleSelectFilter}
      onValidFilter={handleValidFilter}
      onPressMenu={onPressMenu}
    />
  )
}
