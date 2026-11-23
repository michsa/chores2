import React, { useEffect } from 'react'
import { useTheme } from '@emotion/react'
import { min, max } from 'lodash'
import { useForm, useFlags } from '../hooks'
import { Theme } from '../theme'
import { FilterConfig, TaskType } from '../types'
import {
  SpacedList,
  Row,
  Card,
  Icon,
  IconButton,
  IconButtonProps,
  Section,
  Picker,
  Text,
  Divider,
  Button
} from '.'
// import DateTimeInput from './DateTimeInput'
import TagPicker from './TagPicker'
import { priorityOptions } from '../utils'
import NumberInput from './NumberInput'

/**
 * an icon button with different styling depending on whether the filter it's
 * associated with is active (state is set), or selected (widget is rendered).
 */
type FilterButtonProps = IconButtonProps & {
  isSelected: boolean
  isActive: boolean
}
// if filter is active, accent/primary
// if selected, underline/primary or highlight/primary
const ToggleButton = ({
  isSelected,
  isActive,
  ...props
}: FilterButtonProps) => {
  const selectedBg = (p: boolean) => (p ? 'highlight' : 'underline')
  const defaultBg = (p: boolean) => (p ? 'highlight' : 'foreground')
  return (
    <IconButton
      color={isActive ? 'accent' : 'primaryText'}
      backgroundColor={isSelected ? selectedBg : defaultBg}
      {...props}
    />
  )
}

type FilterComponentProps = {
  theme: Theme
  state: FilterConfig
  setField: <K extends keyof FilterConfig>(
    key: K
  ) => (value: FilterConfig[K]) => void
}


const TypeWidget = ({ state, setField }: FilterComponentProps) => {
  const { isSet, toggle, enabled } = useFlags(state.type)
  const toggleAndSet = (x: TaskType) => {
    toggle(x)
    setField('type')(enabled)
  }

  return (
    <Row spacing="s">
      <IconButton
        name="repeat"
        size="regular"
        variant="primary"
        color={isSet('recurring') ? 'accent' : 'highlight'}
        onPress={() => toggleAndSet('recurring')}
      />
      <IconButton
        name="1x-mobiledata"
        size="regular"
        variant="primary"
        color={isSet('once') ? 'accent' : 'highlight'}
        onPress={() => toggleAndSet('once')}
      />
      <IconButton
        name="bucket"
        size="regular"
        variant="primary"
        color={isSet('bucket') ? 'accent' : 'highlight'}
        onPress={() => toggleAndSet('bucket')}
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
      <IconButton name="star" size="regular" disabled backgroundColor={_ => "highlight"} />
      <Row style={{ flex: 2 }}>
        <NumberInput
          style={{ flex: 1 }}
          value={minPoints}
          minValue={undefined}
          maxValue={maxPoints}
          placeholder="0"
          allowEmpty={true}
          onChangeText={value => {
            console.log('onChangeText before', { minPoints, maxPoints, value })
            setField('points')([value, max([value, maxPoints])])
            console.log('onChangeText after', { minPoints, maxPoints, value })
          }}
        />
        <Text>–</Text>
        <NumberInput
          style={{ flex: 1 }}
          value={maxPoints}
          minValue={minPoints}
          maxValue={undefined}
          allowEmpty={true}
          placeholder="∞"
          onChangeText={value =>
            setField('points')([min([value, minPoints]), value])
          }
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
      <IconButton name="flag" size="regular" disabled backgroundColor={_ => "highlight"} />
      <Picker
        options={priorityOptions.filter(({ value }) => value <= maxPriority)}
        selectedValue={minPriority}
        onValueChange={value => setField('priority')([value, maxPriority])}
      />
      <Text>–</Text>
      <Picker
        options={priorityOptions.filter(({ value }) => value >= minPriority)}
        selectedValue={maxPriority}
        onValueChange={value => setField('priority')([minPriority, value])}
      />
    </Row>
  )
}

const ScheduledWidget = ({ state, setField }: FilterComponentProps) => {
  return (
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
}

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
        marginHorizontal: theme.spacing.xs,
        paddingLeft: theme.spacing.s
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
