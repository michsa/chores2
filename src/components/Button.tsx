import React from 'react'
import { useTheme } from '@emotion/react'
import styled from '@emotion/styled'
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

const StyledButton = styled('button', {
  shouldForwardProp: prop =>
    prop !== 'color' && prop !== 'fontColor' && prop !== 'onPress',
})<ButtonProps>(({ theme, color = 'accent', disabled }) => ({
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
  '&:disabled': {
    cursor: 'default',
  },
}))

export const BaseButton = ({
  onPress,
  title,
  icon,
  iconSize,
  labelSize,
  color = 'accent',
  fontColor,
  disabled,
  ...props
}: ButtonProps) => {
  const theme = useTheme()
  const textColor = fontColor ?? readableText(theme, color)
  return (
    <StyledButton
      type="button"
      disabled={disabled}
      onClick={onPress}
      color={color}
      {...props}>
      <Row spacing="xs" justify="center">
        {icon && <Icon name={icon} color={textColor} size={iconSize} />}
        {title && (
          <Text variant="button" color={textColor} size={labelSize}>
            {title}
          </Text>
        )}
      </Row>
    </StyledButton>
  )
}

export const Button = variants({
  default: BaseButton,
})
export default Button
