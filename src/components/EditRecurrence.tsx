import React, { useEffect } from 'react'
import { Picker, Row, Box } from '.'
import { Frequency, Interval } from '../types'
import { useForm } from '../hooks'
import { frequencyOptions, maybePlural } from '../utils'
import NumberInput from './NumberInput'

const EditRecurrence = ({
  value = { frequency: Frequency.WEEK, count: 1 },
  onChange,
}: {
  value?: Interval
  onChange: (r: Interval) => void
}) => {
  const { form, setField } = useForm<Interval>(value)

  useEffect(() => {
    onChange(form)
  }, [form])

  return (
    <Row
      flex={1}
      minWidth={200}
      justify="space-around">
      <Box flex={1}>
        <NumberInput
          value={form.count}
          minValue={1}
          onChangeText={v => setField('count')(v ?? 1)}
        />
      </Box>
      <Box flex={3} marginLeft="m">
        <Picker
          selectedValue={form.frequency}
          onValueChange={setField('frequency')}
          options={frequencyOptions.map(option => ({
            ...option,
            label: maybePlural(option.label, form.count),
          }))}
        />
      </Box>
    </Row>
  )
}

export default EditRecurrence
