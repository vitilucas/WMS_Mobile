import { Icon, Text, View } from '@/components'
import { FlowSchema } from '@/constants/flow'
import { useLoading } from '@/contexts/loading'
import { useProfile } from '@/contexts/profile'
import { useUser } from '@/contexts/user'
import {
  Button,
  confirm,
  Container,
  EmptyList,
  FloatingButton,
  InputRef,
  Searchbar,
  Separator,
  useColors,
  useTheme,
} from '@hproinformatica/hpro-components'
import { isNothing, isNullOrUndefined } from '@hproinformatica/hpro-functions'
import { DrawerActions } from '@react-navigation/native'
import { useFocusEffect, useNavigation, useRouter } from 'expo-router'
import { Fragment, useCallback, useRef, useState } from 'react'
import { FlatList, Pressable, RefreshControl } from 'react-native'
import {
  onDelete,
  onFilterData,
  onFinalize,
  onInclude,
  onProcess,
} from './events'
import { styles } from './styles'
import type { CalcFields } from './types'

export default () => {
  /* Schema */
  const schema = FlowSchema.Wilerkar

  /* Contexts */
  const colors = useColors()
  const loading = useLoading()
  const navigation = useNavigation()
  const profile = useProfile()
  const router = useRouter()
  const theme = useTheme()
  const user = useUser()

  /* States */
  const [data, setData] = useState<CalcFields[]>([])
  const [search, setSearch] = useState<string>('')

  /* Refs */
  const refSearch = useRef<InputRef>(null)

  const tok = user.get('tok')
  const emp = Number(user.get('emp'))
  const dep = Number(profile.get('dep'))

  useFocusEffect(
    useCallback(() => {
      handleProcess()
    }, []),
  )

  async function handleProcess() {
    loading.setValue(true)
    try {
      refSearch.current?.focus()
      const _data = await onProcess({ tok, emp, dep })
      if (isNothing(_data)) return
      setData(_data)
    } finally {
      loading.setValue(false)
    }
  }

  async function handleCreate() {
    loading.setValue(true)
    try {
      const response = await onInclude({ tok, emp, dep })

      if (isNothing(response)) return

      router.push(
        `/(${schema})/(transfers)/transfer/${response.num}?create&emp=${response.emp}&dep=${response.dep}&num=${response.num}`,
      )
    } finally {
      loading.setValue(false)
    }
  }

  async function handleDelete(item?: CalcFields) {
    if (isNullOrUndefined(item)) return

    if (
      !(await confirm({
        title: 'Confirmação',
        message: `Deseja excluir a lista de transferência?`,
        negativeText: 'Cancelar',
        positiveText: 'Excluir',
      }))
    )
      return

    loading.setValue(true)
    try {
      await onDelete({ tok, emp, dep, num: item.num })
      await handleProcess()
    } finally {
      loading.setValue(false)
    }
  }

  async function handleFinalize(item?: CalcFields) {
    if (isNullOrUndefined(item)) return

    if (
      !(await confirm({
        title: 'Confirmação',
        message: `Deseja finalizar a lista de transferência?`,
        negativeText: 'Cancelar',
        positiveText: 'Finalizar',
      }))
    )
      return

    loading.setValue(true)
    try {
      await onFinalize({ tok, emp, dep, num: item.num })
      await handleProcess()
    } finally {
      loading.setValue(false)
    }
  }

  async function handleUpdate(item?: CalcFields) {
    if (isNullOrUndefined(item)) return
    router.push(
      `/(${schema})/(transfers)/transfer/${item.num}?update&emp=${item.emp}&dep=${item.dep}&num=${item.num}`,
    )
  }

  async function handleInteract(
    interaction: HPro.Interaction,
    item?: CalcFields,
  ) {
    switch (interaction) {
      case 'create':
        handleCreate()
        break
      case 'delete':
        handleDelete(item)
        break
      case 'finalize':
        handleFinalize(item)
        break
      case 'update':
        handleUpdate(item)
        break
    }
  }

  const filteredData = onFilterData(data, search)

  return (
    <Fragment>
      <Container
        title={'Listas de transferência'}
        icon={
          <Icon
            color={theme.value.primaryText}
            name={'menu'}
            size={30}
            onPress={() => {
              navigation.dispatch(DrawerActions.toggleDrawer())
            }}
          />
        }
      >
        <View style={styles.searchbar}>
          <Searchbar
            onChangeText={setSearch}
            placeholder={'Pesquisar'}
            ref={refSearch}
            value={search}
            Icon={({ stage, onPress }) => (
              <Icon
                color={theme.value.primary}
                name={stage === 'clear' ? 'close' : 'magnify'}
                size={30}
                onPress={onPress}
              />
            )}
          />
        </View>
        <FlatList
          data={filteredData}
          keyExtractor={(item) => `${item.emp}.${item.num}`}
          refreshControl={
            <RefreshControl
              colors={[theme.value.primaryText]}
              progressBackgroundColor={theme.value.primary}
              refreshing={loading.value}
              onRefresh={handleProcess}
            />
          }
          renderItem={({ item }) => (
            <Fragment>
              <View>
                <Pressable
                  onPress={() => handleInteract('update', item)}
                  style={styles.item}
                >
                  <Text
                    style={{
                      ...styles.titleBold,
                      color: theme.value.foregroundText,
                    }}
                  >
                    {'Número..: '}
                    <Text
                      style={{
                        ...styles.title,
                        color: theme.value.foregroundText,
                      }}
                    >
                      {`${item._num}`}
                    </Text>
                  </Text>
                  <Text
                    style={{
                      ...styles.titleBold,
                      color: theme.value.foregroundText,
                    }}
                  >
                    {'Cadastro: '}
                    <Text
                      style={{
                        ...styles.title,
                        color: theme.value.foregroundText,
                      }}
                    >
                      {`${item.cad}`}
                    </Text>
                  </Text>
                  <Text
                    style={{
                      ...styles.titleBold,
                      color: theme.value.foregroundText,
                    }}
                  >
                    {'Itens...: '}
                    <Text
                      style={{
                        ...styles.title,
                        color: theme.value.foregroundText,
                      }}
                    >
                      {`${item.qtd}`}
                    </Text>
                  </Text>
                </Pressable>
                <View style={styles.buttons}>
                  <Button
                    style={{
                      ...styles.buttonDelete,
                      underlayColor: colors.value.RED_OVERLAY,
                      backgroundColor: colors.value.RED,
                    }}
                    onPress={() => handleInteract('delete', item)}
                  >
                    <Text
                      style={{
                        color: theme.value.primaryText,
                      }}
                    >
                      {'Excluir'}
                    </Text>
                    <Icon
                      name={'delete'}
                      color={theme.value.primaryText}
                      size={20}
                    />
                  </Button>
                  <Button
                    style={{
                      ...styles.buttonFinalize,
                      backgroundColor: theme.value.primary,
                    }}
                    onPress={() => handleInteract('finalize', item)}
                  >
                    <Text
                      style={{
                        color: theme.value.primaryText,
                      }}
                    >
                      {'Finalizar'}
                    </Text>
                    <Icon
                      name={'check-circle-outline'}
                      color={theme.value.primaryText}
                      size={20}
                    />
                  </Button>
                </View>
              </View>
            </Fragment>
          )}
          ItemSeparatorComponent={() => (
            <Fragment>
              <Separator />
            </Fragment>
          )}
          ListEmptyComponent={
            <EmptyList
              title={'Nenhuma lista de transferência encontrada'}
              message={'Crie uma nova lista de transferência para começar'}
            />
          }
        />
        <View style={styles.floating}>
          <FloatingButton
            icon={
              <Icon
                color={theme.value.primaryText}
                name={'plus'}
                size={30}
                suppressHighlighting
                onPress={() => handleInteract('create')}
              />
            }
          />
        </View>
      </Container>
    </Fragment>
  )
}
