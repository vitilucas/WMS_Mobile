import { useThemeColor } from '@/hooks/useThemeColor'
import { ActivityIndicator as NativeActivityIndicator } from 'react-native'
import { ActivityIndicatorProps } from './types'

export function ActivityIndicator(props: ActivityIndicatorProps) {
  const color = useThemeColor({ color: props.color }, 'text')

  return (
    <NativeActivityIndicator
      {...props}
      color={color}
    />
  )
}
