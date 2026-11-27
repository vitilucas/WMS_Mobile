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
          icon={'archive-plus'}
          route={'/(wilerkar)/include'}
          title={'Inclusão de posição'}
        />
        <SmartButton
          icon={'ballot-recount'}
          route={'/(wilerkar)/(transfers)'}
          title={'Listas de transferência'}
        />
        <SmartButton
          icon={'archive-marker'}
          route={'/(wilerkar)/position'}
          title={'Consulta por posição'}
        />
        <SmartButton
          icon={'archive-search'}
          route={'/(wilerkar)/material'}
          title={'Consulta por material'}
        />
        <SmartButton
          icon={'archive-check'}
          route={'/(wilerkar)/(requests)'}
          title={'Solicitações'}
        />
      </SmartView>
    </Container>
  )
}
