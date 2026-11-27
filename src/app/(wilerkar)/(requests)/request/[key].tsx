import { Icon, Text, View } from '@/components'
import { FlowSchema } from '@/constants/flow'
import { useLoading } from '@/contexts/loading'
import { useProfile } from '@/contexts/profile'
import { useUser } from '@/contexts/user'
import { toNumber } from '@/functions'
import {
  Button,
  Container,
  alert,
  confirm,
  useColors,
  useTheme,
} from '@hproinformatica/hpro-components'
import { post } from '@hproinformatica/hpro-functions'
import { router, useFocusEffect, useGlobalSearchParams } from 'expo-router'
import { Fragment, useCallback, useState } from 'react'
import { FlatList, Pressable, RefreshControl } from 'react-native'
import { onProcess } from './events'
import { styles } from './styles'
import type { CalcFields, RequestData } from './types'

export default () => {
  const params = useGlobalSearchParams()

  /* Schema */
  const schema = FlowSchema.Wilerkar

  /* Contexts */
  const colors = useColors()
  const loading = useLoading()
  const profile = useProfile()
  const theme = useTheme()
  const user = useUser()

  const TOK = user.get('tok')
  const EMP = Number(user.get('emp'))
  const DEP = Number(profile.get('dep'))
  const { key } = params

  const [data, setData] = useState<CalcFields[]>([])
  const [request, setRequest] = useState<RequestData | null>(null)
  const [refresh, setRefresh] = useState<boolean>(false)

  useFocusEffect(
    useCallback(() => {
      handleProcess()
      if (request === null) loadRequest()
    }, []),
  )

  async function handleStart() {
    if (!(await confirm({
      title: 'Atenção',
      message: 'Deseja realmente iniciar a separação?',
    }))) {
      return
    }

    loading.setValue(true)
    try {
      const response = await post<null>('$request_start', {
        tok: TOK,
        emp: EMP,
        dep: DEP,
        num: key as string
      })

      if (!response.success) {
        return alert({
          title: 'Atenção',
          message: response.message,
        })
      }

      setRequest((prev) => {
        if (!prev) return prev
        return { ...prev, sit: 'Separando' }
      })
    } finally {
      loading.setValue(false)
    }
  }

  async function handleConfirm() {
    if (!(await confirm({
      title: 'Atenção',
      message: 'Deseja realmente baixar a solicitação?',
    }))) {
      return
    }

    loading.setValue(true)
    try {
      const response = await post('$request_finalize', {
        tok: TOK,
        emp: EMP,
        num: key as string,
      })

      if (!response.success) {
        alert({ title: 'Atenção', message: response.message })
        return
      }

      alert({ title: 'Atenção', message: 'Solicitação baixada com sucesso' })
      router.back()
    } finally {
      loading.setValue(false)
    }
  }

  async function handleReverse() {
    if (!(await confirm({
      title: 'Atenção',
      message: 'Deseja realmente estornar a solicitação?',
    }))) {
      return
    }

    loading.setValue(true)
    try {
      const response = await post('$request_reverse', {
        tok: TOK,
        emp: EMP,
        num: key as string,
      })

      if (!response.success) {
        alert({ title: 'Atenção', message: response.message })
        return
      }

      alert({ title: 'Atenção', message: 'Solicitação estornada com sucesso' })
      router.back()
    } finally {
      loading.setValue(false)
    }
  }

  async function handleProcess() {
    setRefresh(true)
    try {
      setData(await onProcess({ tok: TOK, emp: EMP, dep: DEP, num: key as string }))
    } finally {
      setRefresh(false)
    }
  }

  async function handleAction(item: CalcFields) {
    router.push(`/(${schema})/(requests)/position/${item.loa}?num=${params?.key}&emp=${EMP}&dep=${DEP}&qtdsep=${quantitySeparated}`)
  }

  function itemColor(item: CalcFields) {
    if (item.sep === 0) {
      if (quantityRequested === quantitySeparated) return colors.value.GRAY_LIGHT as string
      return colors.value.GREEN_LIGHT as string
    }
    if (item.sal === 0) return colors.value.BLUE as string
    return colors.value.SKY_BLUE as string
  }

  async function loadRequest() {
    loading.setValue(true)
    try {
      const response = await post<RequestData>('$request_get', {
        tok: TOK,
        emp: EMP,
        num: key as string,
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

  const quantitySeparated = Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
  })
    .format(data.reduce((acc, item) => acc + item.sep, 0))
  const quantityRequested = Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
  })
    .format(Number(request?.qtd ?? 0))

  const disabled = toNumber(quantitySeparated) >= toNumber(quantityRequested)

  return (
    <Fragment>
      <Container
        title={'Separação'}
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
        actions={[
          <Icon
            color={theme.value.primaryText}
            name={'rotate-left'}
            size={30}
            onPress={handleReverse}
          />
        ]}
      >
        <View
          style={{
            ...styles.userContainer,
            backgroundColor: theme.value.secondary,
          }}
        >
          <Text style={styles.userText}>
            {user.get('usrdes').toUpperCase()}
          </Text>
        </View>
        <View
          style={{
            ...styles.depositContainer,
            backgroundColor: theme.value.secondary,
          }}
        >
          <Text style={styles.depositText}>
            {profile.get('depdes').toUpperCase()}
          </Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>
            {`SOL. ${request?._num}`}
          </Text>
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
              {`SOLICITADO: ${quantityRequested}`}
            </Text>
            <Text style={{ fontWeight: 'bold', fontSize: 18 }}>
              {`SEPARADO: ${quantitySeparated}`}
            </Text>
          </View>
        </View>
        <FlatList
          data={data}
          keyExtractor={(item) => item.loa.toString()}
          style={{
            paddingTop: 10,
          }}
          refreshControl={
            <RefreshControl
              colors={[theme.value.primaryText]}
              progressBackgroundColor={theme.value.primary}
              refreshing={refresh}
              onRefresh={handleProcess}
            />
          }
          ListEmptyComponent={
            <View style={styles.listEmptyContainer}>
              <Text style={styles.listEmptyTitle}>
                {'Material não disponível em nenhuma posição'}
              </Text>
            </View>
          }
          ListFooterComponent={<View style={{ height: 80 }} />}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          renderItem={({ item }) => {
            const itemDisabled = (item.sep === 0 && disabled) || (request?.sit !== 'Separando')
            return (
              <Pressable
                disabled={itemDisabled}
                style={styles.itemActionContainer}
                onPress={() => handleAction(item)}
              >
                <Fragment>
                  <View style={styles.itemTextContainer}>
                    <Text
                      style={{
                        ...styles.textTitle,
                        color: itemDisabled
                          ? colors.value.GRAY as string
                          : colors.value.BLACK as string,
                      }}
                    >
                      {`POS. ${item.loa}`}
                    </Text>
                    <Text
                      style={{
                        ...styles.text,
                        color: itemDisabled
                          ? colors.value.GRAY as string
                          : colors.value.BLACK as string,
                      }}
                    >
                      {item._loa}
                    </Text>
                    <View style={styles.textSeparator} />
                    <Text
                      style={{
                        ...styles.text,
                        color: itemDisabled
                          ? colors.value.GRAY as string
                          : colors.value.BLACK as string,
                        fontWeight: 'bold',
                      }}
                    >
                      {`SALDO: ${item._sal}`}
                    </Text>
                  </View>
                  <View
                    style={{
                      ...styles.itemTextRightContainer,
                      backgroundColor: itemColor(item),
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color: itemDisabled
                          ? colors.value.GRAY as string
                          : colors.value.BLACK as string,
                      }}
                    >
                      {item.sep}
                    </Text>
                  </View>
                </Fragment>
              </Pressable>
            )
          }}
        />
        <View style={styles.footerContainer}>
          <Button
            disabled={request?.sit !== 'Pendente'}
            style={{
              ...styles.footerButton,
              backgroundColor: (request?.sit !== 'Pendente')
                ? theme.value.disabled
                : theme.value.primary,
            }}
            onPress={handleStart}
          >
            <Text style={{
              color: colors.value.WHITE as string,
              fontWeight: 'bold'
            }}>
              {'SEPARAR'}
            </Text>
          </Button>
          <Button
            disabled={toNumber(quantitySeparated) === 0}
            style={{
              ...styles.footerButton,
              backgroundColor: (toNumber(quantitySeparated) === 0)
                ? theme.value.disabled
                : theme.value.primary,
            }}
            onPress={handleConfirm}
          >
            <Text style={{
              color: colors.value.WHITE as string,
              fontWeight: 'bold'
            }}>
              {'BAIXAR SOLICITAÇÃO'}
            </Text>
            <Icon
              name='download'
              size={24}
              color={colors.value.WHITE as string}
            />
          </Button>
        </View>
      </Container>
    </Fragment>
  )
}
