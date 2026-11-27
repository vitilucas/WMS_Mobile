import { IconProps } from '../Icon/types'

export interface SmartButtonProps {
  route: string
  icon: IconProps['name']
  title: string
  visible?: boolean
}
