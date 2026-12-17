import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sub } from 'date-fns'

import { useDispatch, useForm, useSelector } from '../hooks'
import { upsertTask } from '../redux/thunks'
import { getTaskWithTags } from '../redux/selectors'
import {
  TaskSettingsInput,
  Frequency,
} from '../types'
import { priorityOptions, toDateTime } from '../utils'
import {
  Text,
  Card,
  TextInput,
  Icon,
  Picker,
  SpacedList,
  Row,
  Section,
  Box,
  ErrorBanner,
  Pressable,
} from '../components'
import { usePageHeaderAction } from '../header'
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

  usePageHeaderAction('save', onSubmit)

  return (
    <Box>
      {error && <ErrorBanner>{error}</ErrorBanner>}
      <SpacedList margin="s" spacing="s">
        <Card>
          <TextInput
            autoFocus
            placeholder="Name"
            fontSize="large"
            value={form.name}
            onChangeText={setField('name')}
          />
        </Card>
        <Card>
          <SpacedList spacing="s">
            <Row spacing="xl">
              <Row flex={2}>
                <Icon name="star" />
                <Box flex={1}>
                  <NumberInput
                    placeholder="Points"
                    maxValue={999}
                    value={form.points}
                    onChangeText={setField('points')}
                  />
                </Box>
              </Row>
              <Pressable flex={1} onPress={() => toggleBucket()}>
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
              </Pressable>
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
        </Card>

        <Card flex={3}>
          <Row>
            <Icon name="flag" />
            <Box flex={1}>
              <Picker
                selectedValue={form.priority}
                onValueChange={setField('priority')}
                options={priorityOptions}
              />
            </Box>
          </Row>
        </Card>

        <TagsInput value={form.tagNames} onUpdate={setField('tagNames')} />

        {!form.scheduled && !form.deadline && form.type !== 'bucket' && (
          <Row spacing="m">
            <Box flex={1}>
              <Button
                icon="calendar"
                title="Schedule"
                onPress={() => setField('scheduled')(defaultDateTime)}
              />
            </Box>
            <Box flex={1}>
              <Button
                icon="alert-circle"
                title="Set deadline"
                onPress={() => setField('deadline')(defaultDateTime)}
              />
            </Box>
          </Row>
        )}
        {!!(form.scheduled || form.deadline) && (
          <Card>
            <SpacedList spacing="s">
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
                  <Box flex={1}>
                    <EditRecurrence
                      value={form.deadlineWarning}
                      onChange={setField('deadlineWarning')}
                    />
                  </Box>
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
                <Pressable flex={1} paddingLeft="xl" onPress={() => toggleRecurring()}>
                  <Switch
                    value={form.type === 'recurring'}
                    onChange={toggleRecurring}
                  />
                </Pressable>
              </Row>
            </SpacedList>
          </Card>
        )}

        <Card>
          <Text>Notes</Text>
          <MultilineTextInput
            value={form.notes}
            onChangeText={setField('notes')}
          />
        </Card>
      </SpacedList>
    </Box>
  )
}

export default EditTask
