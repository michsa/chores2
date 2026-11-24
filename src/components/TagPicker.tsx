import React, { useEffect, useState } from 'react'
import { useTheme } from '@emotion/react'
import { without } from 'lodash'

import { Icon, Row, IconButton } from '.'
import { IconName } from './Icon'
import TagList from './TagList'
import Picker from './Picker'
import { useSelector } from '../hooks'
import { getTags } from '../redux/selectors'

export type TagPickerProps = {
  value: string[]
  onChange: (tags: string[]) => void
  icon?: IconName
  excludeTags?: string[]
  placeholderText?: string
}
const TagPicker = ({
  value,
  onChange,
  icon = 'tag',
  excludeTags = [],
  placeholderText = 'Select tags...',
}: TagPickerProps) => {
  const theme = useTheme()
  const tags = useSelector(getTags)
  const [selected, setSelected] = useState<string[]>(value)

  const tagOptions = tags
    .filter(tag => !selected.includes(tag.id) && !excludeTags.includes(tag.id))
    .map(({ id, name }) => ({ label: name, value: id }))

  useEffect(() => onChange(selected), [selected])

  return (
    <Row>
      <Icon name={icon} />
      <div
        style={{
          flex: 1,
          borderBottom: `1px solid ${theme.colors.underline}`,
          paddingBottom: theme.spacing.xs,
        }}>
        <TagList
          tags={tags.filter(tag => selected.includes(tag.id))}
          onPressTag={tag =>
            setSelected(currentTags => without(currentTags, tag.id))
          }>
          <Picker
            // remount after each selection so the select snaps back to the
            // placeholder (the picked tag is now shown in the TagList)
            key={selected.length}
            selectedValue=""
            containerStyle={{
              height: theme.sizes.buttonHeight,
              minWidth: 100,
              flexShrink: 1,
            }}
            options={[{ label: placeholderText, value: '' }, ...tagOptions]}
            onValueChange={tag =>
              tag && setSelected(currentTags => [...currentTags, tag])
            }
          />
        </TagList>
      </div>
      {!!value.length && (
        <IconButton
          name="delete"
          size="regular"
          onPress={() => setSelected([])}
        />
      )}
    </Row>
  )
}
export default TagPicker
