import React from 'react'
import { get } from 'lodash'
import { useTheme } from '@emotion/react'
import FeatherIcon from '@react-native-vector-icons/feather'
import Octicon from '@react-native-vector-icons/octicons'
import MaterialIcon from '@react-native-vector-icons/material-icons'
import MaterialDesignIcon from '@react-native-vector-icons/material-design-icons'
import FontAwesomeIcon from '@react-native-vector-icons/fontawesome6'

import { Theme } from '../theme'
import { variants } from './utils'

const octicons = ['stopwatch', 'pin', 'graph', 'grabber', 'dot']
const materialIcons = ['add-alarm', '1x-mobiledata', 'filter-1']
const materialDesignIcons = ['bucket-outline']
const fontAwesomeIcons = ['1', 'bucket']

type FeatherIconProps = React.ComponentProps<typeof FeatherIcon>
export type IconProps = Omit<FeatherIconProps, 'size' | 'name'> & {
  // ideally we'd limit `color` to theme colors, but react-navigation
  // passes in arbitrary color strings, so we have to support them
  color?: keyof Theme['colors'] | string
  size?: keyof Theme['iconSizes'] | number
  name: any
}
const BaseIcon = ({
  color = 'text',
  size = 'regular',
  name,
  onPress,
  ...props
}: IconProps) => {
  const theme = useTheme()
  const themeSize =
    typeof size === 'string' ? get(theme.iconSizes, size, 20) : size
  // get the theme color if there is one, else treat it as a plain color string
  const themeColor = get(theme.colors, color, color)
  const Component = materialIcons.includes(name) ? MaterialIcon
    : name.startsWith('numeric-1') || materialDesignIcons.includes(name) ? MaterialDesignIcon
    : name.startsWith('sort') || octicons.includes(name) ? Octicon
    : fontAwesomeIcons.includes(name) ? FontAwesomeIcon
    : FeatherIcon
  return (
    <Component size={themeSize} iconStyle="solid" color={themeColor} name={name} {...props} />
  )
}

export const SmallIcon = (props: IconProps) => (
  <BaseIcon color="text" size="small" {...props} />
)

export const HeaderIcon = ({ style, ...props }: IconProps) => {
  const theme = useTheme()
  return (
    <BaseIcon
      size="header"
      color="accent"
      style={[{ padding: theme.spacing.s }, style]}
      {...props}
    />
  )
}

export const Icon = variants({
  default: BaseIcon,
  header: HeaderIcon,
  small: SmallIcon,
})
export default Icon
