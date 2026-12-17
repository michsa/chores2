import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { add } from 'date-fns'
import { maxBy } from 'lodash'
import styled from '@emotion/styled'

import {
  Card,
  ViewCard,
  Text,
  IconButton,
  Row,
  SpacedList,
  Icon,
  Box,
  ErrorBanner,
  Pressable,
} from '../components'
import { usePageHeaderAction } from '../header'
import PointsRemaining from '../components/PointsRemaining'
import MultilineTextInput from '../components/MultilineTextInput'
import NumberInput from '../components/NumberInput'
import DateTimeInput from '../components/DateTimeInput'
import Switch from '../components/Switch'
import { useDispatch, useSelector, useForm } from '../hooks'
import { getTask } from '../redux/selectors'
import { completeTask } from '../redux/thunks'
import { CompletionInput, DateTime, TaskSettings } from '../types'
import {
  toDateTime,
  addInterval,
  toDate,
  printInterval,
  printDate,
} from '../utils'

type PartialCompletionInput = Omit<CompletionInput, 'points'> & {
  points?: number
  nextDate?: DateTime
  notes?: string
}

const NoUnderline = styled(Text)(({ theme }) => ({
  borderBottomColor: theme.colors.foreground,
}))

const calcDefaultNextDate = (
  settings: TaskSettings,
  completionDate: DateTime
) => {
  if (settings.type !== 'recurring') return undefined

  const scheduleOrDeadline = settings.scheduled ?? settings.deadline
  const recurrenceBasis = maxBy(
    [
      scheduleOrDeadline,
      { date: completionDate.date, time: scheduleOrDeadline?.time },
    ],
    r => r && toDate(r)
  )!
  return addInterval(settings.interval, recurrenceBasis)
}

const EditCompletion = () => {
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const dispatch = useDispatch()
  const task = useSelector(getTask, id)

  const [error, setError] = useState<string | null>(null)

  const pointsRemaining = task
    ? task.settings.points - (task.runningPoints ?? 0)
    : 0
  const defaultDateTime = toDateTime(new Date(), false)

  const { form, setField } = useForm<PartialCompletionInput>({
    date: defaultDateTime,
    points: pointsRemaining,
    isFull: true,
  })

  const defaultNextDate = task ? calcDefaultNextDate(task.settings, form.date) : undefined

  const onSubmit = () => {
    if (!task) return
    if (!form.points) return setError('Completion must have points')
    const nextDate = form.nextDate ?? defaultNextDate
    dispatch(completeTask({ ...(form as CompletionInput), nextDate }, task.id))
    navigate(-1)
  }

  usePageHeaderAction('check', onSubmit)

  return (
    <Box>
      {error && <ErrorBanner>{error}</ErrorBanner>}
      {task && (
      <SpacedList margin="s" spacing="s">
        <ViewCard>
          <Row>
            <Icon name="check" size="large" />
            <Text size="large">{task.settings.name}</Text>
          </Row>
        </ViewCard>
        <Card>
          <DateTimeInput
            icon="stopwatch"
            value={form.date}
            onChange={setField('date')}
            maximumDate={add(new Date(), { days: 1 })}
          />
        </Card>
        <Row>
          <Card flex={3}>
            <Row>
              <Icon name="star" />
              <Box flex={1}>
                <NumberInput
                  placeholder="Pts"
                  minValue={1}
                  maxValue={255}
                  value={form.points}
                  onChangeText={p => {
                    setField('points')(p)
                    setField('isFull')(p !== undefined && p >= pointsRemaining)
                  }}
                />
              </Box>
              <Text>of</Text>
              <PointsRemaining {...task} />
            </Row>
          </Card>
          <Pressable flex={4} onPress={() => setField('isFull')(!form.isFull)}>
            <Card>
              <Row>
                <Icon name={form.isFull ? 'check-circle' : 'circle'} />
                <Box flex={1}>
                  <Text>{form.isFull ? 'Complete!' : 'Partial'}</Text>
                </Box>
                <Switch value={form.isFull} onChange={setField('isFull')} />
              </Row>
            </Card>
          </Pressable>
        </Row>
        {form.isFull && task.settings.type === 'recurring' && (
          <Card>
            <SpacedList spacing="s">
              <Row spacing="m" align="flex-end">
                <Box flex={0}>
                  <Text>
                    Next {task.settings.deadline ? 'deadline' : 'scheduled'}
                  </Text>
                </Box>
                <Box
                  flex={1}
                  display="flex"
                  direction="row"
                  align="center"
                  wrap="wrap"
                  justify="flex-end">
                  {task.settings.scheduled && (
                    <Row>
                      <Icon size="small" color="placeholderText" name="calendar" />
                      <Text color="placeholderText">
                        {printDate(task.settings.scheduled)}
                      </Text>
                    </Row>
                  )}
                  {task.settings.deadline && (
                    <Row>
                      <Icon size="small" color="placeholderText" name="alert-circle" />
                      <Text color="placeholderText">
                        {printDate(task.settings.deadline)}
                      </Text>
                    </Row>
                  )}
                  <Row marginLeft="s">
                    <Icon size="small" color="placeholderText" name="repeat" />
                    <Text color="placeholderText">
                      {printInterval(task.settings.interval)}
                    </Text>
                  </Row>
                </Box>
              </Row>
              {form.nextDate ? (
                <DateTimeInput
                  icon="repeat"
                  value={form.nextDate}
                  onChange={setField('nextDate')}
                  clearable
                />
              ) : (
                <Row>
                  <Icon name="repeat" />
                  <Box flex={1}>
                    <NoUnderline variant="input">
                      {defaultNextDate ? printDate(defaultNextDate, 'long') : ''}
                    </NoUnderline>
                  </Box>
                  <IconButton
                    size="small"
                    name="edit-2"
                    color="text"
                    onPress={() => setField('nextDate')(defaultNextDate)}
                  />
                </Row>
              )}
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
      )}
    </Box>
  )
}

export default EditCompletion
