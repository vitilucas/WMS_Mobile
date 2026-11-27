import { useScreenOptions } from '@/hooks/useScreenOptions'
import { Stack } from 'expo-router'
import { HeaderProps } from './types'

export function Header(props: HeaderProps) {
  const { stack } = useScreenOptions()

  const { isHidden = !stack.headerShown, title, right } = props

  return (
    <Stack.Screen
      options={{
        title,
        headerShown: !isHidden,
        headerRight: right,
      }}
    />
  )
}
