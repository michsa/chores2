import React from 'react'
import { useParams } from 'react-router-dom'
import { sortBy, reverse, isEmpty } from 'lodash'

import {
  Text,
  Card,
  ViewCard,
  IconButton,
  Row,
  SpacedList,
  Icon,
  Divider,
  Box,
  Centered,
} from '../components'
import { useTheme } from '@emotion/react'
import TagList from '../components/TagList'
import PointsRemaining from '../components/PointsRemaining'
import BucketSize from '../components/BucketSize'
import { useSelector } from '../hooks'
import { getTaskWithTags, getTaskCompletions } from '../redux/selectors'
import {
  priorityLabel,
  printInterval,
  printDate,
  toDate,
  calcUrgency,
} from '../utils'

const TaskDetails = () => {
  const theme = useTheme()
  const { id = '' } = useParams()
  const task = useSelector(getTaskWithTags, id)
  const completions = useSelector(getTaskCompletions, id)

  const urgency = task ? calcUrgency({ ...task, completions }) : 0

  if (!task) return null

  return (
    <Centered $maxWidth={720}>
      <SpacedList margin="s">
        <Row spacing="l" as={ViewCard}>
          {task.settings.type === 'bucket' && (
            <Box
              backgroundColor="highlight"
              borderRadius="xl"
              padding="xs"
              margin={-theme.spacing.xs}>
              <Icon name="bucket" color="primaryText" />
            </Box>
          )}
          <Box flex={1}>
            <Text variant="primary" size="large">
              {task.settings.name}
            </Text>
          </Box>
          <Row>
            <Icon name="alert-triangle" size="small" />
            <Text>{urgency.toFixed(2)}</Text>
          </Row>
        </Row>
        <Row>
          <ViewCard flex={2}>
            <Row>
              <Icon name="star" />
              {task.settings.type === 'bucket' ? (
                <BucketSize {...task.settings} />
              ) : (
                <PointsRemaining {...task} />
              )}
            </Row>
          </ViewCard>
          <ViewCard flex={3}>
            <Row>
              <Icon name="flag" />
              <Text variant="primary">
                {priorityLabel(task.settings.priority)}
              </Text>
            </Row>
          </ViewCard>
        </Row>

        {(task.settings.scheduled || task.settings.deadline) && (
          <Row as={ViewCard} justify="space-between">
            {task.settings.scheduled && (
              <Row>
                <Icon name="calendar" />
                <Text variant="primary">
                  {printDate(task.settings.scheduled)}
                </Text>
              </Row>
            )}
            {task.settings.deadline && (
              <Row spacing="l">
                <Icon name="alert-circle" />
                <Text variant="primary">
                  {printDate(task.settings.deadline)}
                </Text>
              </Row>
            )}
            <SpacedList alignSelf="flex-end">
              {!isEmpty(task.settings.deadlineWarning) && (
                <Row>
                  <Icon size="small" name="calendar" />
                  <Text>
                    {printInterval(task.settings.deadlineWarning)} before
                  </Text>
                </Row>
              )}
              {task.settings.type === 'recurring' && (
                <Row>
                  <Icon size="small" name="repeat" />
                  <Text>after {printInterval(task.settings.interval)}</Text>
                </Row>
              )}
            </SpacedList>
          </Row>
        )}

        <ViewCard>
          <Row>
            <Icon name="tag" />
            <TagList tags={task.tags} />
          </Row>
        </ViewCard>

        {task.settings.notes && (
          <Card>
            <Text>Notes</Text>
            <Text variant="property">{task.settings.notes}</Text>
          </Card>
        )}

        {completions.length > 0 && (
          <SpacedList>
            <Divider size="xs" />

            <Row padding="xs">
              <Icon color="primaryText" size="small" name="check" />
              <Text
                size="regular"
                color="primaryText"
                weight={500}>
                Completions
              </Text>
            </Row>

            {reverse(sortBy(completions, c => toDate(c.date))).map(c => (
              <Card key={c.id}>
                <SpacedList spacing="s">
                  <Row minHeight={theme.iconSizes.xxlarge}>
                    <Row flex={1} spacing="l">
                      <Icon
                        name={c.isFull ? 'check-circle' : 'circle'}
                        color="primaryText"
                      />
                      <Row>
                        <Icon size="small" name="star" />
                        <Text variant="primary">{c.points}</Text>
                      </Row>
                      <Row>
                        <Icon size="small" name="stopwatch" />
                        <Text variant="primary">
                          {printDate(c.date, 'short')}
                        </Text>
                      </Row>
                    </Row>
                    <Box marginRight={-theme.spacing.xs}>
                      <IconButton
                        size="small"
                        name="edit-2"
                        color="text"
                      />
                    </Box>
                  </Row>
                  {c.notes && <Text>{c.notes}</Text>}
                </SpacedList>
              </Card>
            ))}
          </SpacedList>
        )}
      </SpacedList>
    </Centered>
  )
}

export default TaskDetails
