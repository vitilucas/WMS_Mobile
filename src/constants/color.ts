import { ColorValue } from 'react-native'
import { FlowSchema } from './flow'

export interface TColors {
  BLACK: ColorValue
  BLACK_OVERLAY: ColorValue
  BLUE: ColorValue
  CYAN_DARK: ColorValue
  CYAN: ColorValue
  CYAN_OVERLAY: ColorValue
  SKY_BLUE: ColorValue
  GRAY_DARK: ColorValue
  GRAY_LIGHT: ColorValue
  GRAY: ColorValue
  GREEN: ColorValue
  GREEN_LIGHT: ColorValue
  RED: ColorValue
  RED_OVERLAY: ColorValue
  WHITE: ColorValue
  YELLOW: ColorValue
  ///
  background: ColorValue
  backgroundText: ColorValue
  disabled: ColorValue
  foreground: ColorValue
  foregroundText: ColorValue
  primary: ColorValue
  primaryText: ColorValue
  secondary: ColorValue
  secondaryText: ColorValue
  ///
  text: ColorValue
  icon: ColorValue
  // background: ColorValue
  tint: ColorValue
  notification: ColorValue
  tabBarPrimary: ColorValue
  tabBarBackground: ColorValue
  tabBarText: ColorValue
  tabBarBorder: ColorValue
}

export type TSchema = {
  [key in FlowSchema]: TColors
}

export default {
  edantex: {
    BLACK: '#000',
    BLACK_OVERLAY: 'rgba(0, 0, 0, 0.5)',
    BLUE: '#1e90ff',
    CYAN_DARK: '#033d59',
    CYAN: '#014e73',
    CYAN_OVERLAY: 'rgba(1, 78, 115, 0.5)',
    SKY_BLUE: '#87CEEB',
    GRAY_DARK: '#263238',
    GRAY_LIGHT: '#F2F2F2',
    GRAY: '#90A4AE',
    GREEN: '#008000',
    GREEN_LIGHT: '#00FF00',
    RED: '#f00',
    RED_OVERLAY: 'rgba(255, 0, 0, 0.5)',
    WHITE: '#fff',
    YELLOW: '#ff0',
    ///
    background: '#fff',
    backgroundText: '#000',
    disabled: '#90A4AE',
    foreground: '#F2F2F2',
    foregroundText: '#263238',
    primary: '#1b1464',
    primaryText: '#fff',
    secondary: '#101022',
    secondaryText: '#90A4AE',
    ///
    text: '#000',
    icon: '#fff',
    // background: '#fff',
    tint: '#fff',
    notification: 'rgb(255, 69, 58)',
    tabBarPrimary: 'rgb(10, 132, 255)',
    tabBarBackground: 'rgb(18, 18, 18)',
    tabBarText: 'rgb(229, 229, 231)',
    tabBarBorder: 'rgb(39, 39, 41)',
    selected: '#ff0',
  },
  ph2: {
    BLACK: '#000',
    BLACK_OVERLAY: 'rgba(0, 0, 0, 0.5)',
    BLUE: '#1e90ff',
    CYAN_DARK: '#1C8C81',
    CYAN: '#03A696',
    CYAN_OVERLAY: '#11a199cc',
    SKY_BLUE: '#87CEEB',
    GRAY_DARK: '#263238',
    GRAY_LIGHT: '#F2F2F2',
    GRAY: '#90A4AE',
    GREEN: '#008000',
    GREEN_LIGHT: '#00FF00',
    RED: '#f00',
    RED_OVERLAY: 'rgba(255, 0, 0, 0.5)',
    WHITE: '#fff',
    YELLOW: '#ff0',
    ///
    background: '#fff',
    backgroundText: '#000',
    disabled: '#90A4AE',
    foreground: '#F2F2F2',
    foregroundText: '#263238',
    primary: '#03A696',
    primaryText: '#fff',
    secondary: '#1C8C81',
    secondaryText: '#90A4AE',
    ///
    text: '#000',
    icon: '#fff',
    // background: '#fff',
    tint: '#fff',
    notification: 'rgb(255, 69, 58)',
    tabBarPrimary: 'rgb(10, 132, 255)',
    tabBarBackground: 'rgb(18, 18, 18)',
    tabBarText: 'rgb(229, 229, 231)',
    tabBarBorder: 'rgb(39, 39, 41)',
    selected: '#ff0',
  },
  wilerkar: {
    BLACK: '#000',
    BLACK_OVERLAY: 'rgba(0, 0, 0, 0.5)',
    BLUE: '#1e90ff',
    CYAN_DARK: '#033d59',
    CYAN: '#014e73',
    CYAN_OVERLAY: 'rgba(1, 78, 115, 0.5)',
    SKY_BLUE: '#87CEEB',
    GRAY_DARK: '#263238',
    GRAY_LIGHT: '#F2F2F2',
    GRAY: '#90A4AE',
    GREEN: '#008000',
    GREEN_LIGHT: '#00FF00',
    RED: '#f00',
    RED_OVERLAY: 'rgba(255, 0, 0, 0.5)',
    WHITE: '#fff',
    YELLOW: '#ff0',
    ///
    background: '#fff',
    backgroundText: '#000',
    disabled: '#90A4AE',
    foreground: '#F2F2F2',
    foregroundText: '#263238',
    primary: '#0899da',
    primaryText: '#fff',
    secondary: '#2C7799',
    secondaryText: '#90A4AE',
    ///
    text: '#000',
    icon: '#fff',
    // background: '#fff',
    tint: '#fff',
    notification: 'rgb(255, 69, 58)',
    tabBarPrimary: 'rgb(10, 132, 255)',
    tabBarBackground: 'rgb(18, 18, 18)',
    tabBarText: 'rgb(229, 229, 231)',
    tabBarBorder: 'rgb(39, 39, 41)',
    selected: '#ff0',
  }
} as TSchema
