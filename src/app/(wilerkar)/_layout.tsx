import { Icon, Text, View } from '@/components'
import { FlowSchema } from '@/constants/flow'
import { useFlow } from '@/contexts/flow'
import { useUser } from '@/contexts/user'
import { useColors, useTheme } from '@hproinformatica/hpro-components'
import { DrawerItem, DrawerItemList } from '@react-navigation/drawer'
import { useFocusEffect, useRouter } from 'expo-router'
import { Drawer } from 'expo-router/drawer'
import { Fragment, useCallback } from 'react'
import { Platform, SafeAreaView, ScrollView, StatusBar } from 'react-native'
import { styles } from './styles'

export default function DrawerLayout() {

  /* Contexts */
  const colors = useColors()
  const flow = useFlow()
  const router = useRouter()
  const theme = useTheme()
  const user = useUser()

  useFocusEffect(
    useCallback(() => {
      onProcess()
    }, [])
  )

  function onProcess() {
    const schema = flow.get('schema')

    if (schema !== FlowSchema.Wilerkar)
      router.replace(`/(${schema})/home`)
  }

  return (
    <Fragment>
      <Drawer
        initialRouteName={'home/index'}
        screenOptions={{
          drawerItemStyle: {
            display: 'none',
          },
          drawerActiveBackgroundColor: theme.value.primary as string,
          drawerActiveTintColor: theme.value.primaryText as string,
          drawerInactiveBackgroundColor: 'transparent',
          drawerInactiveTintColor: theme.value.disabled as string,
          headerShown: false,
        }}
        drawerContent={(props) => (
          <Fragment>
            <SafeAreaView
              style={{
                backgroundColor: theme.value.secondary,
                paddingTop:
                  Platform.OS === 'android' ? StatusBar.currentHeight : 0,
              }}
            />
            <View
              style={{
                ...styles.header,
                backgroundColor: theme.value.secondary,
              }}
            >
              <Text
                style={{
                  ...styles.title,
                  color: theme.value.primaryText,
                }}
              >
                {user.data?.usrdes ?? 'Carregando...'}
              </Text>
              <Text
                style={{
                  ...styles.description,
                  color: theme.value.primaryText,
                }}
              >
                {user.data?.empdes ?? 'Carregando...'}
              </Text>
            </View>
            <View
              style={{
                ...styles.list,
                backgroundColor: theme.value.background,
              }}
            >
              <ScrollView>
                <View style={{
                  gap: 5,
                  padding: 5
                }}>
                  <DrawerItemList
                    {...props}
                    {...user}
                  />
                  <DrawerItem
                    inactiveTintColor={theme.value.disabled as string}
                    label={'Configurações'}
                    icon={({ color, focused, size }) => (
                      <Icon
                        color={color}
                        name={focused ? 'cog' : 'cog-outline'}
                        size={size}
                      />
                    )}
                    onPress={() => {
                      router.replace('/(settings)/settings')
                    }}
                  />
                </View>
              </ScrollView>
            </View>
          </Fragment>
        )}
      >
        <Drawer.Screen
          name={'home/index'}
          options={{
            title: 'Início',
            drawerItemStyle: {
              display: 'flex'
            },
            drawerIcon: ({ color, focused, size }) => (
              <Icon
                color={color}
                name={focused ? 'home' : 'home-outline'}
                size={size}
              />
            ),
          }}
        />
        <Drawer.Screen
          name={'include'}
          options={{
            title: 'Inclusão de posição',
            drawerItemStyle: {
              display: 'flex'
            },
            drawerIcon: ({ color, focused, size }) => (
              <Icon
                color={color}
                name={focused ? 'archive-plus' : 'archive-plus-outline'}
                size={size}
              />
            ),
          }}
        />
        <Drawer.Screen
          name={'(transfers)'}
          options={{
            title: 'Listas de transferência',
            drawerItemStyle: {
              display: 'flex'
            },
            drawerIcon: ({ color, focused, size }) => (
              <Icon
                color={color}
                name={focused ? 'ballot-recount' : 'ballot-recount-outline'}
                size={size}
              />
            ),
          }}
        />
        <Drawer.Screen
          name={'position'}
          options={{
            title: 'Consulta por posição',
            drawerItemStyle: {
              display: 'flex'
            },
            drawerIcon: ({ color, focused, size }) => (
              <Icon
                color={color}
                name={focused ? 'archive-marker' : 'archive-marker-outline'}
                size={size}
              />
            ),
          }}
        />
        <Drawer.Screen
          name={'material'}
          options={{
            title: 'Consulta por material',
            drawerItemStyle: {
              display: 'flex'
            },
            drawerIcon: ({ color, focused, size }) => (
              <Icon
                color={color}
                name={focused ? 'archive-search' : 'archive-search-outline'}
                size={size}
              />
            ),
          }}
        />
        <Drawer.Screen
          name={'(requests)'}
          options={{
            title: 'Solicitações',
            drawerItemStyle: {
              display: 'flex'
            },
            drawerIcon: ({ color, focused, size }) => (
              <Icon
                color={color}
                name={
                  focused ? 'archive-check' : 'archive-check-outline'
                }
                size={size}
              />
            ),
          }}
        />
      </Drawer>
    </Fragment>
  )
}
