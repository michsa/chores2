import React from 'react'
import { useTheme } from '@emotion/react'
import { variants } from './utils'
import { Icon, Row, Text } from '.'
import { Theme } from '../theme'
import { readableText } from '../utils'
import { IconName } from './Icon'

export type ButtonProps = {
  title?: string
  icon?: IconName
  iconSize?: keyof Theme['iconSizes']
  labelSize?: keyof Theme['fontSizes']
  color?: keyof Theme['colors']
  fontColor?: keyof Theme['colors']
  onPress?: () => void
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'title' | 'onClick'>

export const BaseButton = ({
  onPress,
  title,
  icon,
  iconSize,
  labelSize,
  color = 'accent',
  fontColor,
  style,
  disabled,
  ...props
}: ButtonProps) => {
  const theme = useTheme()
  const textColor = fontColor ?? readableText(theme, color)
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onPress}
      style={{
        minHeight: theme.sizes.buttonHeight,
        borderRadius: theme.spacing.s,
        backgroundColor: theme.colors[color],
        paddingLeft: theme.spacing.l,
        paddingRight: theme.spacing.l,
        paddingTop: theme.spacing.s,
        paddingBottom: theme.spacing.s,
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: disabled ? 'default' : 'pointer',
        ...style,
      }}
      {...props}>
      <Row spacing="xs" style={{ justifyContent: 'center' }}>
        {icon && <Icon name={icon} color={textColor} size={iconSize} />}
        {title && (
          <Text
            style={{
              textAlign: 'center',
              paddingLeft: theme.spacing.s,
              paddingRight: theme.spacing.s,
              textTransform: 'uppercase',
              fontWeight: 'bold',
            }}
            color={textColor}
            size={labelSize}>
            {title}
          </Text>
        )}
      </Row>
    </button>
  )
}

export const Button = variants({
  default: BaseButton,
})
export default Button
