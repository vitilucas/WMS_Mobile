import { Icon } from '@/components'
import FlowProvider from '@/contexts/flow'
import LoadingProvider from '@/contexts/loading'
import NotificationProvider from '@/contexts/notification'
import ProfileProvider from '@/contexts/profile'
import ServerProvider from '@/contexts/server'
import SoundProvider from '@/contexts/sound'
import SyncProvider from '@/contexts/sync'
import UserProvider from '@/contexts/user'
import { isDarkColor } from '@/functions/colors'
import { useScreenOptions } from '@/hooks/useScreenOptions'
import { ColorsProvider, ThemeProvider, useTheme } from '@hproinformatica/hpro-components'
import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { Fragment, useEffect } from 'react'
import { StatusBar } from 'react-native'
import 'react-native-reanimated'
import { SafeAreaView } from 'react-native-safe-area-context'

// Catch any errors thrown by the Layout component.
export { ErrorBoundary } from 'expo-router'

export default function LayoutRoot() {

  // Load fonts and icons before rendering the app.
  const [loaded, error] = useFonts({
    roboto: require('@/assets/fonts/roboto.ttf'),
    ...Icon.font
  })

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error)
      throw error
  }, [error])

  // Hide the splash screen when the app is ready to be displayed.
  useEffect(() => {
    if (loaded)
      SplashScreen.hideAsync()
  }, [loaded])

  if (!loaded)
    return null

  return (
    <FlowProvider>
      <ColorsProvider>
        <ThemeProvider>
          <LoadingProvider>
            <SoundProvider>
              <ServerProvider>
                <NotificationProvider>
                  <SyncProvider>
                    <UserProvider>
                      <ProfileProvider>
                        <RootLayoutStack />
                      </ProfileProvider>
                    </UserProvider>
                  </SyncProvider>
                </NotificationProvider>
              </ServerProvider>
            </SoundProvider>
          </LoadingProvider>
        </ThemeProvider>
      </ColorsProvider>
    </FlowProvider>
  )
}

function RootLayoutStack() {
  const { stack } = useScreenOptions()
  const theme = useTheme()

  const isDark = isDarkColor(theme.value.primary)

  return (
    <Fragment>
      <SafeAreaView style={{
        backgroundColor: theme.value.primary,
        flex: 1
      }}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <Stack
          screenOptions={{
            ...stack,
            headerShown: false,
            navigationBarHidden: true
          }}
        />
      </SafeAreaView>
    </Fragment>
  )
}
