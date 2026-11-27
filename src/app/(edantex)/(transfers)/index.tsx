import { Icon, Text, View } from '@/components'
import { FlowSchema } from '@/constants/flow'
import { Button, Container, useTheme } from '@hproinformatica/hpro-components'
import { useRouter } from 'expo-router'
import { Fragment } from 'react'
import { styles } from './styles'

export default function ScreenTransfer() {
  /* Schema */
  const schema = FlowSchema.Edantex

  /* Contexts */
  const router = useRouter()
  const theme = useTheme()

  function handleGoBack() {
    router.back()
  }

  function handlePressSingle() {
    router.push(`/(${schema})/(transfers)/(single)`)
  }

  function handlePressPacking() {
    router.push(`/(${schema})/(transfers)/packing`)
  }

  return (
    <Fragment>
      <Container
        title={'Transferência de posição'}
        icon={
          <Icon
            color={theme.value.primaryText}
            name={'chevron-left'}
            size={30}
            onPress={handleGoBack}
          />
        }
      >
        <View style={styles.container}>
          <Button onPress={handlePressSingle}>
            <Icon
              color={theme.value.primaryText}
              name={'tag'}
              size={20}
            />
            <Text
              style={{
                color: theme.value.primaryText,
              }}
            >
              {'Material'}
            </Text>
          </Button>
          <Button onPress={handlePressPacking}>
            <Icon
              color={theme.value.primaryText}
              name={'package'}
              size={20}
            />
            <Text
              style={{
                color: theme.value.primaryText,
              }}
            >
              {'Acondicionamento'}
            </Text>
          </Button>
        </View>
      </Container>
    </Fragment>
  )
}
