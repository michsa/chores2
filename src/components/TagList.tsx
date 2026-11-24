import React from 'react'
import { useTheme } from '@emotion/react'
import { Tag } from '../types'
import Text from './Text'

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
}: TagListProps) => {
  const theme = useTheme()
  const spacing = theme.spacing.xxs
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        flexDirection: 'row',
        alignItems: 'center',
        margin: -spacing,
      }}>
      {tags.map(t => (
        <Text
          key={t.id}
          variant={variant === 'small' ? 'smallTag' : 'tag'}
          style={{ margin: spacing, cursor: onPressTag ? 'pointer' : undefined }}
          onClick={() => onPressTag?.(t)}>
          {t.name}
        </Text>
      ))}
      {children}
    </div>
  )
}
export default TagList
