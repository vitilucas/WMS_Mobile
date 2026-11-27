import { useThemeColor } from '@/hooks/useThemeColor'
import { Button as NativeButton } from 'react-native'
import { ButtonProps } from './types'

export function Button(props: ButtonProps) {
  const color = useThemeColor({}, 'text')

  return (
    <NativeButton
      {...props}
      color={color}
    />
  )
}
