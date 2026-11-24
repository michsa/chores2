import React, { useRef } from 'react'
import styled from '@emotion/styled'
import { useTheme } from '@emotion/react'
import { inputStyle } from '../styles'

const BaseTextarea = styled.textarea(inputStyle)

export type MultilineTextInputProps = {
  value?: string
  onChangeText?: (text: string) => void
  placeholder?: string
  style?: React.CSSProperties
}

export const MultilineTextInput = ({
  value,
  onChangeText,
  placeholder,
  style,
}: MultilineTextInputProps) => {
  const theme = useTheme()
  const ref = useRef<HTMLTextAreaElement>(null)

  const autoSize = () => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + theme.spacing.s + 'px'
  }

  return (
    <BaseTextarea
      ref={ref}
      value={value ?? ''}
      placeholder={placeholder}
      onInput={autoSize}
      onChange={e => onChangeText?.(e.target.value)}
      style={
        {
          resize: 'none',
          paddingLeft: 0,
          paddingRight: 0,
          paddingTop: theme.spacing.s,
          paddingBottom: 0,
          marginTop: 0,
          overflow: 'hidden',
          ...style,
        } as React.CSSProperties
      }
    />
  )
}
export default MultilineTextInput