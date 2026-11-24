import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import { add } from 'date-fns'
import { maxBy } from 'lodash'

import {
  Card,
  ViewCard,
  Text,
  IconButton,
  Row,
  SpacedList,
  Icon,
  PageHeader,
} from '../components'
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
  const theme = useTheme()
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const dispatch = useDispatch()
  const task = useSelector(getTask, id)

  const [error, setError] = useState<string | null>(null)

  if (!task) {
    return <PageHeader title="Complete Task" />
  }

  const pointsRemaining = task.settings.points - (task.runningPoints ?? 0)
  const defaultDateTime = toDateTime(new Date(), false)

  const { form, setField } = useForm<PartialCompletionInput>({
    date: defaultDateTime,
    points: pointsRemaining,
    isFull: true,
  })

  const defaultNextDate = calcDefaultNextDate(task.settings, form.date)

  const onSubmit = () => {
    if (!form.points) return setError('Completion must have points')
    const nextDate = form.nextDate ?? defaultNextDate
    dispatch(completeTask({ ...(form as CompletionInput), nextDate }, task.id))
    navigate(-1)
  }

  return (
    <div>
      <PageHeader
        title="Complete Task"
        actions={
          <IconButton
            variant="primary"
            size="xlarge"
            name="check"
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
        <Row as={ViewCard}>
          <Icon name="check" size="large" />
          <Text size="large">{task.settings.name}</Text>
        </Row>
        <Row as={Card}>
          <DateTimeInput
            icon="stopwatch"
            value={form.date}
            onChange={setField('date')}
            maximumDate={add(new Date(), { days: 1 })}
          />
        </Row>
        <Row>
          <Row as={Card} style={{ flex: 3 }}>
            <Icon name="star" />
            <NumberInput
              placeholder="Pts"
              style={{ flex: 1 }}
              minValue={1}
              maxValue={255}
              value={form.points}
              onChangeText={p => {
                setField('points')(p)
                setField('isFull')(p !== undefined && p >= pointsRemaining)
              }}
            />
            <Text>of</Text>
            <PointsRemaining {...task} />
          </Row>
          <div style={{ flex: 4, cursor: 'pointer' }} onClick={() => setField('isFull')(!form.isFull)}>
            <Row as={Card}>
              <Icon name={form.isFull ? 'check-circle' : 'circle'} />
              <Text style={{ flex: 1 }}>
                {form.isFull ? 'Complete!' : 'Partial'}
              </Text>
              <Switch value={form.isFull} onChange={setField('isFull')} />
            </Row>
          </div>
        </Row>
        {form.isFull && task.settings.type === 'recurring' && (
          <SpacedList as={Card}>
            <Row spacing="m" style={{ alignItems: 'flex-end' }}>
              <Text style={{ flex: 0 }}>
                Next {task.settings.deadline ? 'deadline' : 'scheduled'}
              </Text>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  flex: 1,
                  justifyContent: 'flex-end',
                }}>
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
                <Row style={{ marginLeft: theme.spacing.s }}>
                  <Icon size="small" color="placeholderText" name="repeat" />
                  <Text color="placeholderText">
                    {printInterval(task.settings.interval)}
                  </Text>
                </Row>
              </div>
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
                <Text
                  variant="input"
                  style={{ flex: 1, borderBottomColor: theme.colors.foreground }}>
                  {defaultNextDate ? printDate(defaultNextDate, 'long') : ''}
                </Text>
                <IconButton
                  size="small"
                  name="edit-2"
                  color="text"
                  onPress={() => setField('nextDate')(defaultNextDate)}
                />
              </Row>
            )}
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

export default EditCompletion