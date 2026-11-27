/* Dependencies */
import { Stack } from 'expo-router'
import { Fragment } from 'react'

export default function StackRequestsPositionLayout() {
  return (
    <Fragment>
      <Stack
        screenOptions={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
    </Fragment>
  )
}
