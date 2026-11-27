import { useThemeColor } from '@/hooks/useThemeColor'
import { View } from '../View'
import { SeparatorProps } from './types'

export function Separator(props: SeparatorProps) {
  const color = useThemeColor({ color: props.color }, 'background')

  return (
    <View
      {...props}
      style={[
        {
          borderBottomColor: color,
          borderBottomWidth: 1,
          marginVertical: 8,
          width: '80%'
        },
        props.style
      ]}
    />
  )
}
