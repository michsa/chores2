import React from 'react'
import styled from '@emotion/styled'
import { DateTime } from '../types'
import { Row, Icon, IconButton } from '.'
import { IconName } from './Icon'
import { inputStyle } from '../styles'

export type DateTimeInputProps = {
  value: DateTime
  icon: IconName
  minimumDate?: Date
  maximumDate?: Date
} & (
  | { onChange: (dt?: DateTime) => void; clearable: true }
  | { onChange: (dt: DateTime) => void; clearable?: false }
)

const BaseInput = styled.input([inputStyle, { width: '100%' }])

// DateTime.date is [y, m, d] with month 0-indexed. HTML date inputs want
// yyyy-mm-dd with month 1-indexed.
const toDateString = (dt: DateTime) => {
  const [y, m, d] = dt.date
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}
const toTimeString = (dt: DateTime) => {
  const [h, m] = dt.time!
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}
const fromDateString = (s: string): [number, number, number] => {
  const [y, m, d] = s.split('-').map(Number)
  return [y, m - 1, d]
}
const minMax = (d?: Date) => (d ? d.toISOString().slice(0, 10) : undefined)

/** Date + optional time inputs backed by native HTML date/time pickers. */
export const DateTimeInput = ({
  value,
  icon,
  minimumDate,
  maximumDate,
  clearable,
  onChange,
}: DateTimeInputProps) => {
  return (
    <Row spacing="s" style={{ flex: 1 }}>
      <Icon name={icon} />
      <Row spacing="xs" style={{ flex: 3 }}>
        <BaseInput
          type="date"
          value={toDateString(value)}
          min={minMax(minimumDate)}
          max={minMax(maximumDate)}
          onChange={e =>
            e.target.value && onChange({ date: fromDateString(e.target.value), time: value.time })
          }
        />
      </Row>
      <Row spacing="xs" style={{ flex: 2 }}>
        <BaseInput
          type="time"
          value={value.time ? toTimeString(value) : ''}
          onChange={e =>
            e.target.value &&
            onChange({ ...value, time: e.target.value.split(':').map(Number) as [number, number] })
          }
        />
        {value.time && (
          <IconButton
            name="x"
            size="small"
            onPress={() => onChange({ ...value, time: undefined })}
          />
        )}
      </Row>
      {clearable && (
        <IconButton
          name="x"
          size="regular"
          onPress={() => onChange(undefined)}
        />
      )}
    </Row>
  )
}
export default DateTimeInput