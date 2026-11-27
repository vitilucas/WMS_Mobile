import { Icon, Text, View } from '@/components'
import { useLoading } from '@/contexts/loading'
import { useNotification } from '@/contexts/notification'
import { useUser } from '@/contexts/user'
import type { InputRef } from '@hproinformatica/hpro-components'
import {
  Button,
  Container,
  Input,
  alert,
  error,
  useTheme,
} from '@hproinformatica/hpro-components'
import { isNullOrUndefined, post } from '@hproinformatica/hpro-functions'
import Constants from 'expo-constants'
import { useRouter } from 'expo-router'
import { Fragment, useEffect, useRef, useState } from 'react'
import { Image, ScrollView } from 'react-native'
import { styles } from './styles'
import type { Data } from './types'

export default function AuthSignin() {
  /* Contexts */
  const loading = useLoading()
  const notification = useNotification()
  const router = useRouter()
  const theme = useTheme()
  const user = useUser()

  /* States */
  const [data, setData] = useState<Data>({
    usr: '',
    pwd: '',
  })

  /* References */
  const refUsr = useRef<InputRef>(null)
  const refPwd = useRef<InputRef>(null)

  /* Effects */
  useEffect(() => {
    onProcess()
  }, [])

  function onProcess() {
    if (__DEV__)
      setData({
        usr: 'SUPERVISOR',
        pwd: 'master',
      })
  }

  async function onSignin() {
    if (!data.usr)
      return alert({
        title: 'Campo obrigatório!',
        message: 'O nome de usuário deve ser informado.',
      })
    else if (!data.pwd)
      return alert({
        title: 'Campo obrigatório!',
        message: 'A senha deve ser informada.',
      })

    loading.setValue(true)
    try {
      const response = await post<HPro.User>('$auth_signin', {
        app: Constants.expoConfig?.slug ?? '',
        ide: notification.get('expo'),
        usr: data.usr,
        pwd: data.pwd,
      })

      if (!response.success)
        return alert({
          title: 'Atenção',
          message: response.message,
        })

      if (isNullOrUndefined(response.content))
        return alert({
          title: 'Atenção',
          message: 'Não foi possível efetuar o login.',
        })

      await user.save(response.content)
      router.replace('/')
    } catch (err) {
      error({
        title: 'Erro ao efetuar login!',
        error: err,
      })
    } finally {
      loading.setValue(false)
    }
  }

  function onServer() {
    router.push('/(settings)/server/back')
  }

  return (
    <Fragment>
      <Container
        title={'HPro WMS Mobile'}
        actions={[
          <Icon
            color={theme.value.primaryText}
            name={'server-network'}
            onPress={onServer}
            size={30}
          />,
        ]}
      >
        <ScrollView>
          <View style={styles.container}>
            <View style={styles.logoContainer}>
              <Image
                source={require('@/assets/images/home.png')}
                style={styles.logo}
              />
            </View>
            <View style={styles.inputContainer}>
              <Input
                placeholder={'Usuário'}
                ref={refUsr}
                value={data.usr}
                onChangeText={(value) =>
                  setData((prev) => ({
                    ...prev,
                    usr: value,
                  }))
                }
              />
              <Input
                placeholder={'Senha'}
                ref={refPwd}
                type={'password'}
                value={data.pwd}
                onChangeText={(value) =>
                  setData((prev) => ({
                    ...prev,
                    pwd: value,
                  }))
                }
              />
              <Button onPress={onSignin}>
                <Text
                  style={{
                    color: theme.value.primaryText,
                  }}
                >
                  {'Entrar'}
                </Text>
                <Icon
                  name={'login'}
                  color={theme.value.primaryText}
                  size={20}
                />
              </Button>
            </View>
          </View>
        </ScrollView>
      </Container>
    </Fragment>
  )
}
