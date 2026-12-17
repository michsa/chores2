import React from 'react'
import styled from '@emotion/styled'
import { inputStyle } from '../styles'

export const PickerContainer = styled.div([inputStyle, { paddingLeft: 0 }])

const NativeSelect = styled.select(({ theme }) => ({
  width: '100%',
  border: 'none',
  backgroundColor: 'transparent',
  color: theme.colors.primaryText,
  font: 'inherit',
}))

export type PickerProps<T extends number | string> = {
  selectedValue: T
  onValueChange: (value: T) => void
  options: { label: string; value: T }[]
  containerStyle?: React.CSSProperties
  style?: React.CSSProperties
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange'>

export const Picker = <T extends number | string>({
  selectedValue,
  onValueChange,
  options,
  containerStyle,
  style,
  ...props
}: PickerProps<T>) => (
  <PickerContainer style={containerStyle}>
    <NativeSelect
      value={String(selectedValue)}
      onChange={e => onValueChange(e.target.value as T)}
      style={style}
      {...props}>
      {options.map(({ label, value }) => (
        <option key={String(value)} value={String(value)}>
          {label}
        </option>
      ))}
    </NativeSelect>
  </PickerContainer>
)
export default Picker
