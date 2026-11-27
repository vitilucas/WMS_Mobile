import { isNullOrUndefined, isSymbol } from '@hproinformatica/hpro-functions'
import { ColorValue, processColor } from 'react-native'

export function isDarkColor(color: ColorValue): boolean {
  const colorProcessed = processColor(color)

  if (isNullOrUndefined(colorProcessed) || isSymbol(colorProcessed)) {
    if (__DEV__)
      console.warn('Error: Invalid color')
    return false
  }

  const r = (colorProcessed >> 16) & 0xFF
  const g = (colorProcessed >> 8) & 0xFF
  const b = colorProcessed & 0xFF

  // Converter para sRGB
  const rsrgb = r / 255
  const gsrgb = g / 255
  const bsrgb = b / 255

  // Aplicar a transformação linear
  const rLinear = rsrgb <= 0.03928 ? rsrgb / 12.92 : Math.pow((rsrgb + 0.055) / 1.055, 2.4)
  const gLinear = gsrgb <= 0.03928 ? gsrgb / 12.92 : Math.pow((gsrgb + 0.055) / 1.055, 2.4)
  const bLinear = bsrgb <= 0.03928 ? bsrgb / 12.92 : Math.pow((bsrgb + 0.055) / 1.055, 2.4)

  // Calcular a luminância relativa
  const luminance = 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear

  // Definir um limiar (por exemplo, 0.5)
  return luminance < 0.5
}
