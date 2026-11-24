import { clamp } from 'lodash'
import React, { useState } from 'react'
import { TextInput, TextInputProps } from '.'

const useNumericValue = (value?: number | string, allowEmpty: boolean = false) => {
  const [strValue, setStrValue] = useState(value?.toString() ?? '')
  const setValue = (value: string | number) => setStrValue(value.toString())

  const n = parseInt(strValue, 10)
  return {
    setValue,
    strValue,
    numValue: isNaN(n) ? (allowEmpty ? undefined : 0) : n,
  }
}

export type NumberInputProps = {
  value?: number
  minValue?: number
  maxValue?: number
  allowEmpty?: boolean
  onChangeText: (value?: number) => void
} & Omit<TextInputProps, 'value' | 'onChangeText'>

/**
 * Text input for manipulating a number value.
 * Supports an undefined value while editing or as part of initial state -
 * if the current value is not a number, 0 is passed to `onChangeText`.
 *
 * When the user ends editing (taps outside the component), the current value
 * is clamped to `minValue` and `maxValue`. Waiting until blur to clamp allows
 * the user to completely clear the text while editing.
 */
export const NumberInput = ({
  value,
  minValue = 0,
  maxValue = Infinity,
  allowEmpty = false,
  onChangeText,
  onBlur,
  style,
  ...props
}: NumberInputProps) => {
  const { strValue, numValue, setValue } = useNumericValue(value, allowEmpty)

  const clampValue = () => {
    if (numValue === undefined) return
    const clamped = clamp(numValue, minValue, maxValue)
    setValue(clamped)
    onChangeText(clamped)
  }

  return (
    <TextInput
      inputMode="numeric"
      selectTextOnFocus
      value={strValue}
      onChangeText={text => {
        const filtered = text.replace(/[^0-9^\-]/g, '')
        setValue(filtered)
        const n = parseInt(filtered, 10)
        onChangeText(isNaN(n) ? (allowEmpty ? undefined : 0) : n)
      }}
      onBlur={e => {
        clampValue()
        onBlur?.(e)
      }}
      style={style}
      {...props}
    />
  )
}
export default NumberInput
