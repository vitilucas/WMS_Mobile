import type { GestureResponderEvent, StyleProp, TextStyle } from 'react-native'
import { ExpoRouter } from '../../../.expo/types/router'

export interface LinkProps extends ExpoRouter.__routes {
  // href: string
  isExternal?: boolean
  style: StyleProp<TextStyle>
  onPress?: ((e: React.MouseEvent<HTMLAnchorElement> | GestureResponderEvent) => void)
}
