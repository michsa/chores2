import React from 'react'
import { get } from 'lodash'
import { useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import {
  FiAlertCircle,
  FiAlertTriangle,
  FiArrowLeft,
  FiBarChart2,
  FiBookOpen,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiCircle,
  FiClock,
  FiDelete,
  FiEdit,
  FiEdit2,
  FiFilter,
  FiFlag,
  FiInfo,
  FiMapPin,
  FiMenu,
  FiMinus,
  FiPlus,
  FiRepeat,
  FiSave,
  FiSearch,
  FiSettings,
  FiStar,
  FiTag,
  FiTool,
  FiTrash2,
  FiUser,
  FiX,
} from 'react-icons/fi'
import { IoMdStopwatch } from 'react-icons/io'
import { FaBucket } from 'react-icons/fa6'
import { Md1xMobiledata, MdFilter1 } from 'react-icons/md'

import { Theme } from '../theme'
import { variants } from './utils'

const icons = {
  // feather
  search: FiSearch,
  delete: FiDelete,
  plus: FiPlus,
  filter: FiFilter,
  'check-circle': FiCheckCircle,
  tag: FiTag,
  settings: FiSettings,
  info: FiInfo,
  user: FiUser,
  tool: FiTool,
  edit: FiEdit,
  'edit-2': FiEdit2,
  'trash-2': FiTrash2,
  x: FiX,
  check: FiCheck,
  flag: FiFlag,
  clock: FiClock,
  calendar: FiCalendar,
  star: FiStar,
  repeat: FiRepeat,
  save: FiSave,
  'book-open': FiBookOpen,
  'alert-circle': FiAlertCircle,
  'alert-triangle': FiAlertTriangle,
  // octicons -> feather/ionicons equivalents
  stopwatch: IoMdStopwatch,
  pin: FiMapPin,
  graph: FiBarChart2,
  menu: FiMenu,
  circle: FiCircle,
  minus: FiMinus,
  'arrow-left': FiArrowLeft,
  // fontawesome
  bucket: FaBucket,
  // material
  '1x-mobiledata': Md1xMobiledata,
  'filter-1': MdFilter1,
}
export type IconName = keyof typeof icons

export type IconProps = Omit<React.SVGAttributes<SVGSVGElement>, 'color' | 'size'> & {
  name: IconName
  // react-navigation used to pass in arbitrary color strings, so we allow both
  color?: keyof Theme['colors'] | string
  size?: keyof Theme['iconSizes'] | number
  style?: React.CSSProperties
}

const BaseIcon = ({ color = 'text', size = 'regular', name, ...props }: IconProps) => {
  const theme = useTheme()
  const themeSize =
    typeof size === 'string' ? get(theme.iconSizes, size, 20) : size
  // get the theme color if there is one, else treat it as a plain color string
  const themeColor = get(theme.colors, color, color)
  const Component = icons[name]
  return <Component size={themeSize} color={themeColor} {...props} />
}

export const SmallIcon = (props: IconProps) => (
  <BaseIcon color="text" size="small" {...props} />
)

const HeaderIconBase = styled(BaseIcon)(({ theme }) => ({
  padding: theme.spacing.s,
}))

export const HeaderIcon = (props: IconProps) => (
  <HeaderIconBase size="header" color="accent" {...props} />
)

export const Icon = variants({
  default: BaseIcon,
  header: HeaderIcon,
  small: SmallIcon,
})
export default Icon
