import React from 'react'
import { useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { sortBy, last } from 'lodash'

import { Text, Icon, IconButton, Spacer, Row, SpacedList, Box } from '.'
import PointsRemaining from './PointsRemaining'
import { isCompleted } from '../utils/filters'
import { DateTime, TaskWithTagsAndCompletions, Completion } from '../types'
import {
  shortPriorityLabel,
  printRelativeDate,
  calcUrgency,
  toDate,
  printInterval,
  differenceInIntervals,
  scheduledDate,
} from '../utils'
import { Theme } from '../theme'

// copied from the urgency calc in utils/math for now, so we can show info
// about buckets in the task list
const getBucketStats = (task: TaskWithTagsAndCompletions) => {
  const pointsInLastInterval = task.completions.reduce((points, c) => {
    const cDate = toDate(c.date)
    const diff = differenceInIntervals(
      task.settings.interval!,
      new Date(),
      cDate
    )
    const isWithinLastInterval = diff < 1
    return points + (isWithinLastInterval ? c.points : 0)
  }, 0)

  const pointsRemaining = task.settings.points - pointsInLastInterval
  const percentRemaining = pointsRemaining / task.settings.points
  return `${pointsInLastInterval}/${task.settings.points} (${(
    (1 - percentRemaining) *
    100
  ).toFixed(0)}%)`
}

type DetailSectionProps = {
  icon: string
  text: any
  color?: keyof Theme['colors']
}
const DetailSection = ({ icon, text, color }: DetailSectionProps) => (
  <Row spacing="xs">
    <Icon color={color} name={icon as any} size="small" />
    <Text color={color}>{text}</Text>
  </Row>
)

const DateSection = ({
  date,
  ...props
}: { date: number | DateTime } & Omit<DetailSectionProps, 'text'>) => (
  <DetailSection {...props} text={printRelativeDate(date)} />
)

const LastCompletionSection = ({ completions }: { completions: Completion[] }) => {
  const lastCompletion = last(
    sortBy(completions, c => toDate(c.date))
  )
  return lastCompletion ? (
    <DateSection
      icon={lastCompletion.isFull ? 'check-circle' : 'circle'}
      date={lastCompletion.date}
    />
  ) : null
}

const TaskItemCard = styled(Box, {
  shouldForwardProp: prop => prop !== '$borderColor' && prop !== '$clickable',
})<{
  $borderColor: string
  $clickable?: boolean
}>(({ theme, $borderColor, $clickable }) => ({
  backgroundColor: theme.colors.foreground,
  borderRadius: theme.spacing.s,
  borderLeftWidth: theme.spacing.s,
  borderLeftStyle: 'solid',
  borderLeftColor: $borderColor,
  cursor: $clickable ? 'pointer' : undefined,
}))

const PointBadge = styled(Box, {
  shouldForwardProp: prop => prop !== '$background',
})<{ $background?: keyof Theme['colors'] }>(({ theme, $background = 'highlight' }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingLeft: theme.spacing.s,
  paddingRight: theme.spacing.s,
  height: theme.iconSizes.xlarge,
  minWidth: theme.iconSizes.xlarge,
  borderRadius: theme.spacing.xl,
  backgroundColor: theme.colors[$background],
}))

const TaskName = styled(Text)({
  fontSize: 18,
})

type Props = {
  isPinned: boolean
  item: TaskWithTagsAndCompletions
  onEdit: () => void
  onComplete: () => void
  onPress?: () => void
  onLongPress?: () => void
}

const TaskListItem = ({
  item,
  isPinned,
  onEdit,
  onComplete,
  onPress,
  onLongPress,
}: Props) => {
  const theme = useTheme()

  const borderColor = isPinned
    ? theme.colors.pin
    : isCompleted(item)
    ? theme.colors.accent
    : item.settings.deadline
    ? theme.colors.danger
    : theme.colors.highlight

  return (
    <TaskItemCard
      onClick={onPress}
      onContextMenu={e => {
        e.preventDefault()
        onLongPress?.()
      }}
      $borderColor={borderColor}
      $clickable={!!onPress}>
      <Row paddingX="m" paddingY="xs">
        <SpacedList flex={1} spacing="s" spacer={Spacer}>
          <Row>
            {isPinned && <Icon size="small" name="pin" color="pin" />}
            <PointBadge $background="highlight">
              <PointsRemaining {...item} />
            </PointBadge>

            {item.settings.type === 'recurring' && (
              <Icon size="small" name="repeat" />
            )}
            <TaskName variant="primary">{item.settings.name}</TaskName>
          </Row>
          <Row
            spacing="m"
            justify="flex-start"
            flex={0}
            width="auto">
            {!!item.settings.priority && (
              <DetailSection
                icon="flag"
                color="accent"
                text={shortPriorityLabel(item.settings.priority)}
              />
            )}
            {!item.settings.deadline &&
              !item.settings.scheduled &&
              !(item.settings.type === 'bucket') && (
                <DateSection icon="clock" date={item.createdAt} />
              )}
            {!!item.completions.length && (
              <LastCompletionSection completions={item.completions} />
            )}
            {!!item.settings.scheduled && (
              <DateSection icon="calendar" date={item.settings.scheduled} />
            )}
            {!!item.settings.deadline && (
              <DateSection
                icon="alert-circle"
                color="danger"
                date={item.settings.deadline}
              />
            )}
            {item.settings.type === 'recurring' && (
              <DetailSection
                icon="repeat"
                text={`${printInterval(
                  item.settings.interval,
                  'short'
                )} (${differenceInIntervals(
                  item.settings.interval,
                  new Date(),
                  scheduledDate(item)
                ).toFixed(0)})`}
              />
            )}

            {item.settings.type === 'bucket' && (
              <DetailSection
                icon="repeat"
                text={printInterval(item.settings.interval, 'short')}
              />
            )}
            {item.settings.type === 'bucket' && (
              <DetailSection icon="star" text={getBucketStats(item)} />
            )}
          </Row>
        </SpacedList>
        <SpacedList alignSelf="flex-start">
          <Row spacing="l">
            <IconButton
              variant="primary"
              size="regular"
              name="edit"
              color="underline"
              onPress={onEdit}
            />
            {!isCompleted(item) && (
              <Box alignSelf="flex-start">
                <IconButton
                  variant="primary"
                  name="check-circle"
                  color="accent"
                  size="xxlarge"
                  onPress={onComplete}
                  disabled={isCompleted(item)}
                />
              </Box>
            )}
          </Row>
          <Box alignSelf="flex-end">
            <DetailSection
              color="placeholderText"
              icon="alert-triangle"
              text={calcUrgency(item).toFixed(2)}
            />
          </Box>
        </SpacedList>
      </Row>
    </TaskItemCard>
  )
}

export default TaskListItem
