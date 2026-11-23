import { clamp } from 'lodash'
import React, { useState, useEffect } from 'react'
import { TextInputProps } from 'react-native'
import { TextInput } from '.'

const useNumericValue = (
  value?: number | string,
  allowEmpty: boolean = false
) => {
  const [strValue, setStrValue] = useState(value?.toString() ?? '')
  const setValue = (value: string | number) => setStrValue(value.toString())

  const n = parseInt(strValue, 10)
  return {
    setValue,
    strValue,
    numValue: isNaN(n) ? (allowEmpty ? undefined : 0) : n,
  }
}

type BaseProps = {
  value?: number
  minValue?: number
  maxValue?: number
} & Omit<TextInputProps, 'value' | 'onChangeText' | 'keyboardType'>

type AllowEmptyProps = BaseProps & {
  allowEmpty: true
  onChangeText: (value?: number) => void
}

type NoAllowEmptyProps = BaseProps & {
  allowEmpty?: false
  onChangeText: (value: number) => void
}

type Props = AllowEmptyProps | NoAllowEmptyProps

/**
 * Text input for manipulating a number value.
 * Supports an undefined value while editing or as part of initial state -
 * if the current value is not a number, 0 is passed to `onChangeText`.
 *
 * When the user ends editing (taps outside the component), the current value
 * is clamped to `minValue` and `maxValue`. Waiting until `onEndEditing` to
 * clamp the value allows the user to completely clear the text while editing.
 *
 * The downside is that pressing buttons with `keyboardShouldPersistTaps`
 * enabled does not blur the NumberInput so `onEndEditing` does not get called,
 * which means it's possible to act on the input's value before it's clamped.
 * We can get around this by manually calling `Keyboard.dismiss()` in the press
 * handler on all our important buttons, which triggers `onEndEditing`.
 */
const NumberInput = (props: Props) => {
  const { strValue, numValue, setValue } = useNumericValue(
    props.value,
    props.allowEmpty
  )
  const setClampedValue = () =>
    setValue(
      numValue == undefined // explicit undefined check since 0 is permitted
        ? ''
        : clamp(numValue, props.minValue ?? 0, props.maxValue ?? Infinity)
    )

  useEffect(() => props.onChangeText(numValue as number), [strValue])
  useEffect(setClampedValue, [props.minValue, props.maxValue])

  return (
    <TextInput
      selectTextOnFocus
      blurOnSubmit
      keyboardType="numeric"
      onEndEditing={setClampedValue}
      {...props}
      value={strValue}
      onChangeText={text => setValue(text.replace(/[^0-9^\-]/g, ''))}
    />
  )
}
export default NumberInput
