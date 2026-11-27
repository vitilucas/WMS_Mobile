import { NativeStackNavigationOptions } from '@react-navigation/native-stack'

export interface HeaderProps {
  isHidden?: boolean
  title: string
  right?: NativeStackNavigationOptions['headerRight']
}
