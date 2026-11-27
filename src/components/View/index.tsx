import { useThemeColor } from '@/hooks/useThemeColor'
import { View as NativeView } from 'react-native'
import { ViewProps } from './types'

export function View(props: ViewProps) {
  const color = useThemeColor({}, 'background')

  return (
    <NativeView
      {...props}
      style={[
        {
          backgroundColor: color
        },
        props.style
      ]}
    />
  )
}
