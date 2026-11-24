import React, { Ref } from 'react'
import styled from '@emotion/styled'
import { useTheme } from '@emotion/react'
import { Theme } from '../theme'
import { inputStyle } from '../styles'

export * from './Picker'
export * from './Text'
export * from './Icon'
export * from './SpacedList'
export * from './Button'
export * from './IconButton'
export * from './NumberInput'
export * from './Switch'
export * from './PageHeader'

export type TextInputProps = {
  onChangeText?: (text: string) => void
  onEndEditing?: () => void
  selectTextOnFocus?: boolean
  style?: React.CSSProperties
} & React.InputHTMLAttributes<HTMLInputElement>

const BaseTextInput = styled.input(inputStyle)

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      onChangeText,
      onEndEditing,
      selectTextOnFocus,
      onFocus,
      onBlur,
      onChange,
      style,
      ...props
    },
    ref
  ) => {
    const theme = useTheme()
    return (
      <BaseTextInput
        ref={ref}
        type="text"
        onFocus={e => {
          if (selectTextOnFocus) e.target.select()
          onFocus?.(e)
        }}
        onBlur={e => {
          onEndEditing?.()
          onBlur?.(e)
        }}
        onChange={e => {
          onChangeText?.(e.target.value)
          onChange?.(e)
        }}
        style={
          {
            '--placeholder-color': theme.colors.placeholderText,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      />
    )
  }
)

export const Section = styled.div(({ theme }) => ({
  marginLeft: theme.spacing.m,
  marginRight: theme.spacing.m,
  marginTop: theme.spacing.s,
}))

export const Card = styled.div(({ theme: { spacing, colors } }) => ({
  backgroundColor: colors.foreground,
  paddingLeft: spacing.l,
  paddingRight: spacing.l,
  paddingTop: spacing.s,
  paddingBottom: spacing.s,
  borderRadius: spacing.s,
  borderColor: colors.highlight,
}))

export const ViewCard = styled(Card)(({ theme }) => ({
  paddingTop: theme.spacing.m,
  paddingBottom: theme.spacing.m,
}))

export const Spacer = styled.div<{ size?: keyof Theme['spacing'] }>(
  ({ size = 's', theme }) => ({
    flex: '0 0 auto',
    width: theme.spacing[size],
    height: theme.spacing[size],
  })
)

type DividerProps = {
  direction?: 'h' | 'v'
  size?: keyof Theme['spacing']
  color?: keyof Theme['colors']
}
export const Divider = styled(Spacer)<DividerProps>(
  ({ direction = 'h', size = 's', color = 'highlight', theme }) => ({
    alignSelf: 'stretch',
    ...(direction === 'h' && {
      borderBottom: `1px solid ${theme.colors[color]}`,
      marginBottom: theme.spacing[size],
    }),
    ...(direction === 'v' && {
      borderRight: `1px solid ${theme.colors[color]}`,
      marginRight: theme.spacing[size],
    }),
  })
)
