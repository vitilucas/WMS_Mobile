import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'
import { HeaderOptions } from '@react-navigation/elements'
import { NativeStackNavigationOptions } from '@react-navigation/native-stack'
import { useSchema } from './useSchema'

export function useScreenOptions() {
  const { colors } = useSchema()

  const header = {
    headerShown: true,
    headerStyle: {
      backgroundColor: colors.tabBarBackground,
      shadowColor: colors.tabBarBorder,
    },
    headerTintColor: colors.tint,
    headerTitleAllowFontScaling: true,
    headerTitleStyle: {
      color: colors.tint,
    },
    // headerPressColor: colors.text,
  } as HeaderOptions

  return {
    tabs: {
      ...header,
      tabBarActiveTintColor: colors.tabBarPrimary,
      tabBarAllowFontScaling: true,
      tabBarInactiveTintColor: colors.tabBarText,
      tabBarStyle: {
        backgroundColor: colors.tabBarBackground,
      },
    } as BottomTabNavigationOptions,
    stack: {
      ...header,
    } as NativeStackNavigationOptions,
  }
}
