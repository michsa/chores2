import React from 'react'
import styled from '@emotion/styled'
import { TaskSettings } from '../types'
import { Text, Icon } from '.'

const InlineRow = styled.span(({ theme }) => ({
  display: 'inline-flex',
  gap: theme.spacing.xs,
  alignItems: 'center',
}))

export const PointsRemaining = ({
  settings,
  runningPoints,
}: {
  settings: TaskSettings
  runningPoints: number
}) => {
  if (settings.type === 'bucket') {
    return <Icon name="bucket" size="small" color="primaryText" />
  }
  const pointsRemaining = settings.points - (runningPoints ?? 0)
  return (
    <InlineRow>
      <Text variant="primary">{pointsRemaining}</Text>
      {runningPoints > 0 && <Text>/</Text>}
      {runningPoints > 0 && <Text>{settings.points}</Text>}
    </InlineRow>
  )
}
export default PointsRemaining
