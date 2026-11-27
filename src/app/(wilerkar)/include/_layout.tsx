/* Dependencies */
import { Stack } from 'expo-router'
import { Fragment } from 'react'

export default function StackTranferLayout() {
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
