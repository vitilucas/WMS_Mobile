import { ActivityIndicator, Separator, Text, View } from '@/components'
import Colors from '@/constants/color'
import { FlowSchema } from '@/constants/flow'
import { useFlow } from '@/contexts/flow'
import { useNotification } from '@/contexts/notification'
import { useProfile } from '@/contexts/profile'
import { useServer } from '@/contexts/server'
import { useUser } from '@/contexts/user'
import { Container, alert, useColors, useTheme } from '@hproinformatica/hpro-components'
import { useRouter } from 'expo-router'
import { Fragment, useCallback } from 'react'
import { StyleSheet } from 'react-native'

export default function Root() {

  /* Contexts */
  const colors = useColors()
  const flow = useFlow()
  const notification = useNotification()
  const profile = useProfile()
  const router = useRouter()
  const server = useServer()
  const theme = useTheme()
  const user = useUser()

  const onLayoutRootView = useCallback(async () => {
    await onProcess()
  }, [])

  /* Functions */
  async function onProcess() {
    // Load notifications
    const loadedNotification = await notification.load()
    if (!notification.check(loadedNotification))
      return alert({
        title: 'Erro ao carregar as notificações',
        message: 'Verifique as configurações de notificação do dispositivo e reinicie o aplicativo.',
      })

    // Load server
    const loadedServer = await server.load()
    if (!server.check(loadedServer))
      return router.replace('/(settings)/server/app')

    // Load flow
    const loadedFlow = await flow.load()
    if (!flow.isFlow(loadedFlow))
      return alert({
        title: 'Erro ao carregar o fluxo de trabalho',
        message: 'Verifique a conexão com a internet e reinicie o aplicativo.',
      })
    const schemaTheme = Colors[loadedFlow.schema]

    // Load colors
    colors.setValue({
      ...schemaTheme
    })

    // Load theme
    theme.setValue({
      ...schemaTheme
    })

    // Load user
    const loadedUser = await user.load()
    if (!user.check(loadedUser))
      return router.replace('/(auth)/signin')

    // Load profile
    const loadedProfile = await profile.load()
    if (!profile.check(loadedProfile))
      return router.replace('/(settings)/profile/app')

    // Redirect to home
    switch (loadedFlow.schema) {
      case FlowSchema.Edantex:
        router.replace(`/(${FlowSchema.Edantex})/home`)
        break
      case FlowSchema.Ph2:
        router.replace(`/(${FlowSchema.Ph2})/home`)
        break
      case FlowSchema.Wilerkar:
        router.replace(`/(${FlowSchema.Wilerkar})/home`)
        break
      default:
        alert({
          title: 'Atenção',
          message: [
            'O schema do fluxo de trabalho não foi identificado.',
            '',
            `Schema: ${loadedFlow}`
          ].join('\n')
        })
        break
    }
  }

  return (
    <Fragment>
      <Container>
        <View
          style={{
            ...styles.container,
            backgroundColor: theme.value.primary,
          }}
          onLayout={onLayoutRootView}>
          <ActivityIndicator
            color={theme.value.primaryText}
          />
          <Separator
            color={theme.value.primaryText}
          />
          <Text style={{
            ...styles.text,
            color: theme.value.primaryText,
          }}>
            {'Aguarde enquanto carregamos as infomações...'}
          </Text>
          <Text
            style={{
              ...styles.text,
              color: theme.value.primaryText,
            }}
          >
            {'HPro Informática'}
          </Text>
        </View>
      </Container>
    </Fragment>
  )
}

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    textAlign: 'center',
  },
  hpro: {
    position: 'absolute',
    bottom: '10%',
    fontSize: 14,
    fontWeight: 'bold',
  },
})
