import React, { useEffect } from 'react'
import { useTheme } from '@emotion/react'
import { useForm, useFlags } from '../hooks'
import { Theme } from '../theme'
import { FilterConfig, TaskType } from '../types'
import {
  SpacedList,
  Row,
  Card,
  Icon,
  IconButton,
  Picker,
  Text,
  Divider,
} from '.'
import TagPicker from './TagPicker'
import { priorityOptions } from '../utils'
import NumberInput from './NumberInput'

type FilterComponentProps = {
  theme: Theme
  state: FilterConfig
  setField: <K extends keyof FilterConfig>(
    key: K
  ) => (value: FilterConfig[K]) => void
}

const TypeWidget = ({ state, setField }: FilterComponentProps) => {
  const { isSet, toggle } = useFlags(state.type)
  const types: TaskType[] = ['recurring', 'once', 'bucket']
  const toggleType = (x: TaskType) => {
    toggle(x)
    const next = isSet(x)
      ? (state.type ?? []).filter(t => t !== x)
      : [...(state.type ?? []), x]
    setField('type')(next)
  }

  return (
    <Row spacing="s">
      <IconButton
        name="repeat"
        size="regular"
        variant="primary"
        color={isSet('recurring') ? 'accent' : 'highlight'}
        onPress={() => toggleType('recurring')}
      />
      <IconButton
        name="1x-mobiledata"
        size="regular"
        variant="primary"
        color={isSet('once') ? 'accent' : 'highlight'}
        onPress={() => toggleType('once')}
      />
      <IconButton
        name="bucket"
        size="regular"
        variant="primary"
        color={isSet('bucket') ? 'accent' : 'highlight'}
        onPress={() => toggleType('bucket')}
      />
    </Row>
  )
}

const TagWidget = ({ state, setField }: FilterComponentProps) => (
  <Row>
    <Icon name="tag" />
    <SpacedList spacing="s" style={{ flex: 1 }}>
      <TagPicker
        icon="plus"
        value={state.tagged ?? []}
        onChange={include =>
          setField('tagged')([...(state.tagged ?? []), ...include])
        }
        excludeTags={state.notTagged}
        placeholderText="Include tags..."
      />
      <TagPicker
        icon="minus"
        value={state.notTagged ?? []}
        onChange={exclude =>
          setField('notTagged')([...(state.notTagged ?? []), ...exclude])
        }
        excludeTags={state.tagged}
        placeholderText="Exclude tags..."
      />
    </SpacedList>
  </Row>
)

const PointsWidget = ({ state, setField }: FilterComponentProps) => {
  const minPoints = state.points?.[0]
  const maxPoints = state.points?.[1]
  return (
    <Row spacing="s">
      <IconButton
        name="star"
        size="regular"
        disabled
        backgroundColor="highlight"
      />
      <Row style={{ flex: 2 }}>
        <NumberInput
          style={{ flex: 1 }}
          value={minPoints}
          maxValue={maxPoints}
          allowEmpty={true}
          placeholder="0"
          onChangeText={value => {
            const min = value ?? 0
            const max = maxPoints !== undefined ? Math.max(min, maxPoints) : min
            setField('points')([min, max])
          }}
        />
        <Text>–</Text>
        <NumberInput
          style={{ flex: 1 }}
          value={maxPoints}
          minValue={minPoints}
          allowEmpty={true}
          placeholder="∞"
          onChangeText={value => {
            const max = value ?? 0
            const min = minPoints !== undefined ? Math.min(minPoints, max) : max
            setField('points')([min, max])
          }}
        />
      </Row>
    </Row>
  )
}

const PriorityWidget = ({ state, setField }: FilterComponentProps) => {
  const minPriority =
    state.priority?.[0] ?? priorityOptions[priorityOptions.length - 1].value
  const maxPriority = state.priority?.[1] ?? priorityOptions[0].value
  return (
    <Row spacing="s">
      <IconButton name="flag" size="regular" disabled backgroundColor="highlight" />
      <Picker<number>
        options={priorityOptions.filter(({ value }) => value <= maxPriority)}
        selectedValue={minPriority}
        onValueChange={value => setField('priority')([value, maxPriority])}
      />
      <Text>–</Text>
      <Picker<number>
        options={priorityOptions.filter(({ value }) => value >= minPriority)}
        selectedValue={maxPriority}
        onValueChange={value => setField('priority')([minPriority, value])}
      />
    </Row>
  )
}

const ScheduledWidget = ({ state, setField }: FilterComponentProps) => (
  <Row spacing="s">
    <IconButton
      name="calendar"
      size="regular"
      variant="primary"
      color={state.isScheduled ? 'accent' : 'highlight'}
      onPress={() => setField('isScheduled')(!state.isScheduled)}
    />
    <IconButton
      name="alert-circle"
      size="regular"
      variant="primary"
      color={state.hasDeadline ? 'danger' : 'highlight'}
      onPress={() => setField('hasDeadline')(!state.hasDeadline)}
    />
  </Row>
)

type FilterControlsProps = {
  config: FilterConfig
  onChange: (newConfig: FilterConfig) => void
}
const FilterControls = ({ config = {}, onChange }: FilterControlsProps) => {
  const theme = useTheme()

  const { form, setField } = useForm<FilterConfig>(config)

  useEffect(() => onChange(form), [form])

  return (
    <SpacedList
      as={Card}
      style={{
        marginTop: 0,
        marginBottom: theme.spacing.s,
        marginLeft: theme.spacing.xs,
        marginRight: theme.spacing.xs,
        paddingLeft: theme.spacing.s,
      }}>
      {[TypeWidget, TagWidget, PointsWidget, PriorityWidget, ScheduledWidget].map(
        (Widget, i) => (
          <Widget {...{ theme, setField, state: form, key: i }} />
        )
      )}
      <Divider />
    </SpacedList>
  )
}
export default FilterControls
