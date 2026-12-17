import React from 'react'
import { get } from 'lodash'
import { useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { Theme } from '../theme'
import { readableText } from '../utils'
import Icon, { IconProps } from './Icon'

export type IconButtonProps = IconProps & {
  variant?: 'default' | 'primary'
  backgroundColor?: keyof Theme['colors']
  containerStyle?: React.CSSProperties
  disabled?: boolean
  onPress?: () => void
}

const StyledIconButton = styled('button', {
  shouldForwardProp: prop =>
    prop !== 'containerStyle' && prop !== 'onPress' && prop !== 'variant',
})<{
  $bg: string
  $fullSize: number
  $baseSize: number
  disabled?: boolean
}>(({ $bg, $fullSize, $baseSize, disabled }) => ({
  borderRadius: $baseSize,
  backgroundColor: $bg,
  display: 'flex',
  width: $fullSize,
  height: $fullSize,
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  border: 'none',
  cursor: disabled ? 'default' : 'pointer',
  '&:disabled': {
    cursor: 'default',
  },
}))

export const IconButton = ({
  onPress,
  color = 'accent',
  backgroundColor,
  containerStyle,
  variant = 'default',
  disabled,
  ...props
}: IconButtonProps) => {
  const theme = useTheme()
  const bg =
    backgroundColor ??
    (variant === 'primary' ? get(theme.colors, color, color) : 'transparent')
  const padding = theme.spacing.s
  const baseSize =
    typeof props.size === 'number'
      ? props.size
      : theme.iconSizes[props.size ?? 'regular']
  const fullSize = baseSize + padding * 2
  return (
    <StyledIconButton
      type="button"
      disabled={disabled}
      onClick={onPress}
      $bg={bg}
      $fullSize={fullSize}
      $baseSize={baseSize}
      style={containerStyle}>
      <Icon
        size="header"
        color={variant === 'primary' ? readableText(theme, color) : color}
        {...props}
      />
    </StyledIconButton>
  )
}
export default IconButton
