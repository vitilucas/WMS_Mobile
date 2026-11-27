import { IconProps } from '../Icon/types'

export interface TabsBarIconProps {
  icon: IconProps['name'] | [IconProps['name'], IconProps['name']]
  color: IconProps['color']
  focused: boolean
  size: number
}
