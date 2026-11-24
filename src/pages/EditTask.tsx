import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import { sub } from 'date-fns'

import { useDispatch, useForm, useSelector } from '../hooks'
import { upsertTask } from '../redux/thunks'
import { getTaskWithTags } from '../redux/selectors'
import {
  TaskSettings,
  TaskSettingsInput,
  Frequency,
} from '../types'
import { priorityOptions, toDateTime } from '../utils'
import {
  Text,
  Card,
  TextInput,
  Icon,
  IconButton,
  Picker,
  SpacedList,
  Row,
  PageHeader,
  Section,
} from '../components'
import EditRecurrence from '../components/EditRecurrence'
import MultilineTextInput from '../components/MultilineTextInput'
import NumberInput from '../components/NumberInput'
import TagsInput from '../components/TagsInput'
import Button from '../components/Button'
import DateTimeInput from '../components/DateTimeInput'
import Switch from '../components/Switch'

type PartialTaskSettingsInput = Omit<TaskSettingsInput, 'points'> & {
  points?: number
}

const defaultDateTime = toDateTime(new Date())

const defaultInterval = { frequency: Frequency.WEEK, count: 1 }

const defaultSetings: PartialTaskSettingsInput = {
  name: '',
  points: undefined,
  priority: 0,
  type: 'once',
  interval: defaultInterval,
  deadlineWarning: defaultInterval,
  notes: '',
  tagNames: [],
}

const cleanup = (form: PartialTaskSettingsInput): PartialTaskSettingsInput => {
  const next = { ...form }
  if (next.type === 'bucket') {
    next.scheduled = undefined
    next.deadline = undefined
  }
  if (!next.deadline) {
    next.deadlineWarning = undefined
  }
  if (next.type === 'recurring' && !next.scheduled && !next.deadline) {
    next.type = 'once'
  }
  if (next.type === 'once') {
    next.interval = undefined
  }
  return next
}

const EditTask = () => {
  const theme = useTheme()
  const navigate = useNavigate()
  const { id } = useParams()
  const dispatch = useDispatch()

  const task = id ? useSelector(getTaskWithTags, id) : undefined
  const initial = task
    ? { ...task.settings, tagNames: task.tags.map(tag => tag?.name) }
    : defaultSetings
  const { form, setField } = useForm<PartialTaskSettingsInput>(initial, cleanup)

  const [error, setError] = useState<string | null>(null)

  const toggleBucket = (shouldSet = form.type !== 'bucket') =>
    setField('type')(shouldSet ? 'bucket' : 'once')
  const toggleRecurring = (shouldSet = form.type !== 'recurring') =>
    setField('type')(shouldSet ? 'recurring' : 'once')

  const onSubmit = () => {
    if (!form.name) return setError('Task must have a name')
    if (!form.points) return setError('Task must have points')
    const formToSubmit = form as TaskSettingsInput
    dispatch(upsertTask(formToSubmit, id))
    navigate(-1)
  }

  return (
    <div>
      <PageHeader
        title={id ? 'Edit Task' : 'Add Task'}
        actions={
          <IconButton
            variant="primary"
            size="xlarge"
            name="save"
            color="accent"
            onPress={onSubmit}
          />
        }
      />
      {error && (
        <div style={{ padding: theme.spacing.s, color: theme.colors.danger }}>
          {error}
        </div>
      )}
      <SpacedList style={{ margin: theme.spacing.s }} spacing="s">
        <Card>
          <TextInput
            autoFocus
            placeholder="Name"
            style={{ fontSize: theme.fontSizes.large }}
            value={form.name}
            onChangeText={setField('name')}
          />
        </Card>
        <SpacedList as={Card}>
          <Row spacing="xl">
            <Row style={{ flex: 2 }}>
              <Icon name="star" />
              <NumberInput
                placeholder="Points"
                style={{ flex: 1 }}
                maxValue={999}
                value={form.points}
                onChangeText={setField('points')}
              />
            </Row>
            <div
              onClick={() => toggleBucket()}
              style={{ cursor: 'pointer', flex: 1 }}>
              <Section>
                <Row>
                  <Icon size="regular" name="bucket" />
                  <Text>Bucket</Text>
                  <Switch
                    value={form.type === 'bucket'}
                    onChange={toggleBucket}
                  />
                </Row>
              </Section>
            </div>
          </Row>
          {form.type === 'bucket' && (
            <Row>
              <Icon size="small" name="calendar" />
              <Text>per</Text>
              <EditRecurrence
                value={form.interval}
                onChange={setField('interval')}
              />
            </Row>
          )}
        </SpacedList>

        <Row as={Card} style={{ flex: 3 }}>
          <Icon name="flag" />
          <Picker
            selectedValue={form.priority}
            onValueChange={setField('priority')}
            options={priorityOptions}
          />
        </Row>

        <TagsInput value={form.tagNames} onUpdate={setField('tagNames')} />

        {!form.scheduled && !form.deadline && form.type !== 'bucket' && (
          <Row spacing="m">
            <Button
              style={{ flex: 1 }}
              icon="calendar"
              title="Schedule"
              onPress={() => setField('scheduled')(defaultDateTime)}
            />
            <Button
              style={{ flex: 1 }}
              icon="alert-circle"
              title="Set deadline"
              onPress={() => setField('deadline')(defaultDateTime)}
            />
          </Row>
        )}
        {!!(form.scheduled || form.deadline) && (
          <SpacedList as={Card}>
            {form.scheduled && (
              <DateTimeInput
                clearable
                value={form.scheduled}
                onChange={setField('scheduled')}
                icon="calendar"
                minimumDate={sub(new Date(), { months: 1 })}
              />
            )}
            {form.deadline && (
              <DateTimeInput
                clearable
                value={form.deadline}
                onChange={setField('deadline')}
                icon="alert-circle"
                minimumDate={sub(new Date(), { months: 1 })}
              />
            )}
            {form.deadline && (
              <Row>
                <Icon size="small" name="calendar" />
                <Text>Schedule</Text>
                <EditRecurrence
                  value={form.deadlineWarning}
                  onChange={setField('deadlineWarning')}
                />
                <Text>before</Text>
              </Row>
            )}
            <Row>
              <Icon size="small" name="repeat" />
              <Text>
                {form.type === 'recurring' ? 'Repeat after' : 'Do not repeat'}
              </Text>
              {form.type === 'recurring' && (
                <EditRecurrence
                  value={form.interval}
                  onChange={setField('interval')}
                />
              )}
              <div
                style={{ flex: 1, paddingLeft: theme.spacing.xl }}
                onClick={() => toggleRecurring()}>
                <Switch
                  value={form.type === 'recurring'}
                  onChange={toggleRecurring}
                />
              </div>
            </Row>
          </SpacedList>
        )}

        <Card>
          <Text>Notes</Text>
          <MultilineTextInput
            value={form.notes}
            onChangeText={setField('notes')}
          />
        </Card>
      </SpacedList>
    </div>
  )
}

export default EditTask