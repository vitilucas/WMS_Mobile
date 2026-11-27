import { TColors } from '@/constants/color'
import { FlowSchema } from '@/constants/flow'
import { isUndefined } from '@hproinformatica/hpro-functions'
import { ColorValue } from 'react-native'
import { useSchema } from './useSchema'

export function useThemeColor(
  props: {
    [key in FlowSchema]?: ColorValue
  } & {
    color?: ColorValue
  },
  color: keyof TColors
) {
  if (!isUndefined(props.color))
    return props.color

  const { colors, schema } = useSchema()
  const colorFromProps = props[schema]

  if (colorFromProps)
    return colorFromProps

  return colors[color]
}
