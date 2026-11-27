import { useScreenOptions } from '@/hooks/useScreenOptions'
import { Tabs } from 'expo-router'
import { TabBarProps } from './types'

export function TabBar({
  isHidden,
  title,
}: TabBarProps) {
  const { tabs } = useScreenOptions()

  isHidden ??= !tabs.headerShown

  return (
    <Tabs.Screen
      options={{
        title,
        headerShown: !isHidden,
      }}
    />
  )
}
