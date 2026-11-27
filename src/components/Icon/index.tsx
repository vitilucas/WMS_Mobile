import { useThemeColor } from '@/hooks/useThemeColor'
import { MaterialCommunityIcons as NativeIcon } from '@expo/vector-icons'
import { IconProps } from './types'

function Icon(props: IconProps) {
  const color = useThemeColor({
    color: props.color
  }, 'icon')

  return (
    <NativeIcon
      {...props}
      color={color}
    />
  )
}

Icon.font = NativeIcon.font

export {
  Icon
}

