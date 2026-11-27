import { Link as NativeLink } from 'expo-router'
// import * as WebBrowser from 'expo-web-browser'
import { useThemeColor } from '@/hooks/useThemeColor'
import { Platform } from 'react-native'
import { LinkProps } from './types'

export function Link(props: LinkProps) {
  const { isExternal, ...rest } = props
  const color = useThemeColor({}, 'text')

  return (
    <NativeLink
      {...rest}
      style={[
        {
          color
        },
        props.style
      ]}
      onPress={(e) => {
        if (!isExternal)
          return rest.onPress?.(e)

        if (Platform.OS === 'web')
          return

        // Prevent the default behavior of linking to the default browser on native.
        e.preventDefault()
        // Open the link in an in-app browser.
        // WebBrowser.openBrowserAsync(props.href as string)
      }}
    />
  )
}
