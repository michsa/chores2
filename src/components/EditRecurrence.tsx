import React, { useEffect } from 'react'
import { Picker } from '.'
import { Frequency, Interval } from '../types'
import { useForm } from '../hooks'
import { frequencyOptions, maybePlural } from '../utils'
import NumberInput from './NumberInput'

const EditRecurrence = ({
  value = { frequency: Frequency.WEEK, count: 1 },
  style = {},
  onChange,
}: {
  value?: Interval
  style?: React.CSSProperties
  onChange: (r: Interval) => void
}) => {
  const { form, setField } = useForm<Interval>(value)

  useEffect(() => {
    onChange(form)
  }, [form])

  return (
    <div
      style={{
        ...style,
        minWidth: 200,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
      }}>
      <NumberInput
        style={{ flex: 1 }}
        value={form.count}
        minValue={1}
        onChangeText={v => setField('count')(v ?? 1)}
      />
      <Picker
        containerStyle={{ flexGrow: 3, marginLeft: 8 }}
        selectedValue={form.frequency}
        onValueChange={setField('frequency')}
        options={frequencyOptions.map(option => ({
          ...option,
          label: maybePlural(option.label, form.count),
        }))}
      />
    </div>
  )
}

export default EditRecurrence