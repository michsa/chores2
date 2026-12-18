import React from 'react'
import styled from '@emotion/styled'
import { Box, Text } from '.'
import { Tag } from '../types'

const TagText = styled(Text, {
  shouldForwardProp: prop => prop !== 'clickable',
})<{ clickable?: boolean }>(({ theme, clickable }) => ({
  margin: theme.spacing.xxs,
  cursor: clickable ? 'pointer' : undefined,
}))

export type TagListProps = {
  tags: Tag[]
  variant?: 'default' | 'small'
  onPressTag?: (tag: Tag) => void
  children?: React.ReactNode
}
export const TagList = ({
  tags,
  variant = 'default',
  onPressTag,
  children,
}: TagListProps) => (
  <Box
    display="flex"
    direction="row"
    wrap="wrap"
    align="center"
    margin={-2}>
    {tags.map(t => (
      <TagText
        key={t.id}
        variant={variant === 'small' ? 'smallTag' : 'tag'}
        clickable={!!onPressTag}
        onClick={() => onPressTag?.(t)}>
        {t.name}
      </TagText>
    ))}
    {children}
  </Box>
)
export default TagList
