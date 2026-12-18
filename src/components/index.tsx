import React from 'react'
import styled from '@emotion/styled'
import { Theme } from '../theme'
import { inputStyle } from '../styles'

export * from './layout'
export * from './Picker'
export * from './Text'
export * from './Icon'
export * from './Button'
export * from './IconButton'
export * from './NumberInput'
export * from './Switch'
export * from './BackButton'

export type TextInputProps = {
  onChangeText?: (text: string) => void
  onEndEditing?: () => void
  selectTextOnFocus?: boolean
  style?: React.CSSProperties
  fontSize?: keyof Theme['fontSizes']
} & React.InputHTMLAttributes<HTMLInputElement>

const BaseTextInput = styled('input', {
  shouldForwardProp: prop => prop !== 'fontSize',
})<{ fontSize?: keyof Theme['fontSizes'] }>([
  inputStyle,
  ({ theme, fontSize }) =>
    fontSize ? { fontSize: theme.fontSizes[fontSize] } : {},
])

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      onChangeText,
      onEndEditing,
      selectTextOnFocus,
      onFocus,
      onBlur,
      onChange,
      fontSize,
      ...props
    },
    ref
  ) => (
    <BaseTextInput
      ref={ref}
      type="text"
      fontSize={fontSize}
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
      {...props}
    />
  )
)
