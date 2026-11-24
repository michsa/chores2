import React from 'react'
import styled from '@emotion/styled'
import { useTheme } from '@emotion/react'
import { inputStyle } from '../styles'

export const PickerContainer = styled.div([inputStyle, { paddingLeft: 0 }])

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
}: PickerProps<T>) => {
  const theme = useTheme()
  return (
    <PickerContainer
      style={{ flexGrow: 1, ...containerStyle }}>
      <select
        value={String(selectedValue)}
        onChange={e => onValueChange(e.target.value as T)}
        style={{
          width: '100%',
          border: 'none',
          backgroundColor: 'transparent',
          color: theme.colors.primaryText,
          font: 'inherit',
          ...style,
        }}
        {...props}>
        {options.map(({ label, value }) => (
          <option key={String(value)} value={String(value)}>
            {label}
          </option>
        ))}
      </select>
    </PickerContainer>
  )
}
export default Picker
