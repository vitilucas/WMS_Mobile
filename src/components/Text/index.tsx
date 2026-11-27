import { useThemeColor } from '@/hooks/useThemeColor'
import { Text as NativeText } from 'react-native'
import { TextProps } from './types'

export function Text(props: TextProps) {
  const color = useThemeColor({}, 'text')

  return (
    <NativeText
      {...props}
      style={[
        {
          color
        },
        props.style
      ]}
    />
  )
}

export function MonoText(props: TextProps) {
  return (
    <Text
      {...props}
      style={[props.style, {
        fontFamily: 'SpaceMono'
      }]}
    />
  )
}
