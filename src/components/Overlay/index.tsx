import { StyleSheet } from 'react-native'
import { View } from '../View'
import { OverlayProps } from './types'

export function Overlay(props: OverlayProps) {

  return (
    <View
      {...props}
      style={[
        styles.container,
        props.style,
        { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
