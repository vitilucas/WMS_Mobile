import { AnimatableNumericValue } from 'react-native'
import { IconProps } from '../Icon/types'
import { LinkProps } from '../Link/types'

export interface HeaderIconProps extends LinkProps {
  icon: IconProps['name']
  pressColor?: string
  tintColor?: string
  pressOpacity?: AnimatableNumericValue
}
