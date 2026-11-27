/* Dependencies */
import { Stack } from 'expo-router'
import { Fragment } from 'react'

export default function StackIncludeSingleLayout() {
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
