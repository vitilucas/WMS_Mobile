import { Icon, Text, View } from '@/components'
import { FlowSchema } from '@/constants/flow'
import { useProfile } from '@/contexts/profile'
import { useUser } from '@/contexts/user'
import { Container, useColors, useTheme } from '@hproinformatica/hpro-components'
import { DrawerActions } from '@react-navigation/native'
import { router, useFocusEffect, useNavigation } from 'expo-router'
import { Fragment, useCallback, useState } from 'react'
import { FlatList, Pressable, RefreshControl } from 'react-native'
import { onProcess } from './events'
import { styles } from './styles'
import type { CalcFields } from './types'

export default () => {
  /* Schema */
  const schema = FlowSchema.Wilerkar

  /* Contexts */
  const colors = useColors()
  const navigation = useNavigation()
  const profile = useProfile()
  const theme = useTheme()
  const user = useUser()

  const TOK = user.get('tok')
  const EMP = Number(user.get('emp'))
  const DEP = Number(profile.get('dep'))

  const [data, setData] = useState<CalcFields[]>([])
  const [refresh, setRefresh] = useState<boolean>(false)

  useFocusEffect(
    useCallback(() => {
      handleProcess()
    }, []),
  )

  async function handleProcess() {
    setRefresh(true)
    try {
      setData(await onProcess({
        tok: TOK,
        emp: EMP,
        dep: DEP
      }))
    } finally {
      setRefresh(false)
    }
  }

  async function handleAction(item: CalcFields) {
    router.push(`/(${schema})/(requests)/request/${item.num}?emp=${EMP}&dep=${DEP}`)
  }

  return (
    <Fragment>
      <Container
        title='Solicitações'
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
        <FlatList
          data={data}
          keyExtractor={(item) => item.num}
          style={{
            flex: 1,
            padding: 10,
          }}
          refreshControl={
            <RefreshControl
              colors={[theme.value.primaryText]}
              progressBackgroundColor={theme.value.primary}
              refreshing={refresh}
              onRefresh={handleProcess}
            />
          }
          renderItem={({ item }) => (
            <View style={styles.itemContainer}>
              <Pressable
                style={{
                  ...styles.itemActionContainer,
                  backgroundColor:
                    item.sit === 'Pendente' ? colors.value.YELLOW as string : colors.value.SKY_BLUE as string,
                }}
                onPress={() => handleAction(item)}
              >
                <View
                  style={{
                    ...styles.itemTextContainer,
                    backgroundColor: colors.value.GRAY_LIGHT as string,
                  }}
                >
                  <Text style={styles.itemTextTitle}>SOL. {item._num}</Text>
                  <Text style={{ fontSize: 16 }}>
                    {[item.sol, item.solnom].join(' - ')}
                  </Text>
                </View>
                <View style={{ paddingVertical: 10, flex: 1 }}>
                  <Text style={{ color: '#000', fontWeight: 'bold' }}>
                    {item.sit === 'Pendente'
                      ? 'INICIAR SEPARAÇÃO'
                      : [item.sep, item.sepnom].join(' - ')}
                  </Text>
                </View>
              </Pressable>
            </View>
          )}
        />
      </Container>
    </Fragment>
  )
}
