import React, { useEffect, useState } from 'react'
import { without } from 'lodash'

import { Box, Icon, Row, IconButton } from '.'
import TagList from './TagList'
import Picker from './Picker'
import { useSelector } from '../hooks'
import { getTags } from '../redux/selectors'

export type TagPickerProps = {
  value: string[]
  onChange: (tags: string[]) => void
  icon?: import('./Icon').IconName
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
  const tags = useSelector(getTags)
  const [selected, setSelected] = useState<string[]>(value)

  const tagOptions = tags
    .filter(tag => !selected.includes(tag.id) && !excludeTags.includes(tag.id))
    .map(({ id, name }) => ({ label: name, value: id }))

  useEffect(() => onChange(selected), [selected])

  return (
    <Row>
      <Icon name={icon} />
      <Box
        flex={1}
        borderBottom="1px solid"
        borderBottomColor="underline"
        paddingBottom="xs">
        <TagList
          tags={tags.filter(tag => selected.includes(tag.id))}
          onPressTag={tag =>
            setSelected(currentTags => without(currentTags, tag.id))
          }>
          <Box
            height={42}
            minWidth={100}
            shrink={1}>
            <Picker
              // remount after each selection so the select snaps back to the
              // placeholder (the picked tag is now shown in the TagList)
              key={selected.length}
              selectedValue=""
              options={[{ label: placeholderText, value: '' }, ...tagOptions]}
              onValueChange={tag =>
                tag && setSelected(currentTags => [...currentTags, tag])
              }
            />
          </Box>
        </TagList>
      </Box>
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
