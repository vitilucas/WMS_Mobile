/* Dependencies */
import { Stack } from 'expo-router'
import { Fragment } from 'react'

export default function StackRequestLayout() {
  return (
    <Fragment>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </Fragment>
  )
}
