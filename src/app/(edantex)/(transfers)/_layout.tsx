/* Dependencies */
import { Stack } from 'expo-router'
import { Fragment } from 'react'

export default function StackTransferLayout() {
  return (
    <Fragment>
      <Stack
        screenOptions={{
          headerShown: false
        }}
      />
    </Fragment>
  )
}
