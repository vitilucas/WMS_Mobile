import { Icon, Text } from '@/components'
import { schemas } from '@/constants/flow'
import { useFlow } from '@/contexts/flow'
import { useLoading } from '@/contexts/loading'
import { useServer } from '@/contexts/server'
import { useUser } from '@/contexts/user'
import { Container, Separator, alert, confirm, error, useColors, useTheme } from '@hproinformatica/hpro-components'
import { get, isNull, isNullOrUndefined, post } from '@hproinformatica/hpro-functions'
import { useRouter } from 'expo-router'
import { Fragment } from 'react'
import { ScrollView, TouchableHighlight } from 'react-native'
import { styles } from './styles'

export default function SettingsSettings() {
  /* Contexts */
  const colors = useColors()
  const flow = useFlow()
  const loading = useLoading()
  const router = useRouter()
  const server = useServer()
  const theme = useTheme()
  const user = useUser()

  function onAbout() {
    router.push('/(settings)/system')
  }

  async function onFlow() {
    if (
      !(await confirm({
        title: 'Deseja realmente alterar o fluxo de trabalho?',
        message: 'Esta ação vai recarregar o aplicativo.',
        negativeText: 'Cancelar',
        positiveText: 'Alterar',
      }))
    )
      return

    const schema = flow.get('schema')

    const activeSchema = schemas.indexOf(schema)
    const nextSchema = schemas.at(activeSchema + 1) ?? schemas.at(0)

    // Save new flow
    await flow.save({ schema: nextSchema! })

    // Reload app
    router.replace('/')
  }

  function onProfile() {
    router.push('/(settings)/profile/back')
  }

  async function onSignout() {
    if (
      !(await confirm({
        title: 'Deseja realmente sair?',
        message:
          'Você será desconectado e todas as suas informações não sincronizadas serão perdidas.',
        negativeText: 'Cancelar',
        positiveText: 'Sair',
      }))
    ) {
      return
    }

    loading.setValue(true)
    try {
      await post('$auth_signout', {
        tok: user.get('tok'),
      })

      await user.remove()

      router.replace('/')
    } catch (err) {
      error({
        title: 'Erro ao sair do aplicativo',
        error: err,
      })
    } finally {
      loading.setValue(false)
    }
  }

  function onServer() {
    router.push('/(settings)/server/back')
  }

  async function onTest() {
    if (isNull(server.data))
      return alert({
        title: 'Servidor não configurado!',
        message: 'Antes de testar a conexão, configure o endereço do servidor.',
      })

    if (
      !(await confirm({
        title: 'Deseja realmente testar a conexão?',
        message:
          'O aplicativo tentará se conectar ao servidor e verificar se o mesmo está funcionando corretamente.',
        negativeText: 'Cancelar',
        positiveText: 'Testar',
      }))
    ) {
      return
    }

    loading.setValue(true)
    try {
      const response = await get<string>('$test')

      if (!response.success)
        return alert({
          title: 'Erro ao testar conexão',
          message: response.message,
        })

      if (!isNullOrUndefined(response.content))
        if (response.content === 'OK')
          return alert({
            title: 'Sucesso!',
            message: 'Conexão com o servidor estabelecida com sucesso.',
          })

      alert({
        title: 'Erro ao testar conexão',
        message: 'O servidor não respondeu corretamente.',
      })
    } finally {
      loading.setValue(false)
    }
  }

  return (
    <Fragment>
      <Container
        title={'Configurações'}
        icon={
          <Icon
            color={theme.value.primaryText}
            name={'chevron-left'}
            size={30}
            onPress={() => {
              router.replace('/')
            }}
          />
        }
      >
        <ScrollView>
          <TouchableHighlight
            style={styles.item}
            underlayColor={'rgba(0, 0, 0, 0.12)'}
            onPress={onServer}
          >
            <Fragment>
              <Text style={styles.title}>
                {'Configurações do servidor'}
              </Text>
              <Text style={styles.detail}>
                {'Configurar o endereço e porta do servidor.'}
              </Text>
            </Fragment>
          </TouchableHighlight>
          <Separator />
          <TouchableHighlight
            style={styles.item}
            underlayColor={'rgba(0, 0, 0, 0.12)'}
            onPress={onProfile}
          >
            <Fragment>
              <Text style={styles.title}>
                {'Perfil do dispositivo'}
              </Text>
              <Text style={styles.detail}>
                {'Configurar o perfil do dispositivo.'}
              </Text>
            </Fragment>
          </TouchableHighlight>
          <Separator />
          <TouchableHighlight
            style={styles.item}
            underlayColor={'rgba(0, 0, 0, 0.12)'}
            onPress={onTest}
          >
            <Fragment>
              <Text style={styles.title}>
                {'Testar conexão'}
              </Text>
              <Text style={styles.detail}>
                {'Realizar teste de conexão com o servidor.'}
              </Text>
            </Fragment>
          </TouchableHighlight>
          <Separator />
          <TouchableHighlight
            style={styles.item}
            underlayColor={'rgba(0, 0, 0, 0.12)'}
            onPress={onAbout}
          >
            <Fragment>
              <Text style={styles.title}>
                {'Sobre o sistema'}
              </Text>
              <Text style={styles.detail}>
                {`Informações sobre o sistema.`}
              </Text>
            </Fragment>
          </TouchableHighlight>
          {__DEV__ && (
            <Fragment>
              <Separator />
              <TouchableHighlight
                style={styles.item}
                underlayColor={'rgba(0, 0, 0, 0.12)'}
                onPress={onFlow}
              >
                <Fragment>
                  <Text style={styles.title}>
                    {'Alterar fluxo de trabalho (DEV)'}
                  </Text>
                  <Text style={styles.detail}>
                    {`Alterar o fluxo de trabalho - "${flow.get('schema')}".`}
                  </Text>
                </Fragment>
              </TouchableHighlight>
            </Fragment>
          )}
          <Separator />
          <TouchableHighlight
            style={styles.item}
            underlayColor={'rgba(0, 0, 0, 0.12)'}
            onPress={onSignout}
          >
            <Fragment>
              <Text
                style={{
                  ...styles.title,
                  color: colors.value.RED,
                }}
              >
                {'Sair do aplicativo'}
              </Text>
              <Text style={styles.detail}>
                {`Desconecte seu usuário do aplicativo.`}
              </Text>
            </Fragment>
          </TouchableHighlight>
        </ScrollView>
      </Container>
    </Fragment>
  )
}
