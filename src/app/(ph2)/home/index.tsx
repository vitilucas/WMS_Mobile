import { Icon, SmartButton, SmartView } from '@/components'
import { Container, useTheme } from '@hproinformatica/hpro-components'
import { DrawerActions } from '@react-navigation/native'
import { useNavigation } from 'expo-router'

export default function ScreenHome() {

  /* Contexts */
  const navigation = useNavigation()
  const theme = useTheme()

  return (
    <Container
      title={'Início'}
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
      <SmartView>
        <SmartButton
          icon={'ballot'}
          route={'/(ph2)/(collects)'}
          title={'Listas de coleta'}
        />
        <SmartButton
          icon={'ballot-recount'}
          route={'/(ph2)/(transfers)'}
          title={'Listas de transferência'}
        />
        <SmartButton
          icon={'archive-marker'}
          route={'/(ph2)/position'}
          title={'Consulta por posição'}
        />
        <SmartButton
          icon={'archive-search'}
          route={'/(ph2)/material'}
          title={'Consulta por material'}
        />
      </SmartView>
    </Container>
  )
}
