import React from 'react'
import { SpacedList, Text } from '../components'
import TagList from '../components/TagList'
import { useSelector } from '../hooks'
import { getTags } from '../redux/selectors'

// placeholder — will eventually allow managing tags
const Tags = () => {
  const tags = useSelector(getTags)
  return (
    <div>
      <SpacedList style={{ padding: 16 }} spacing="s">
        <Text color="placeholderText">All tags used in tasks:</Text>
        <TagList tags={tags} />
      </SpacedList>
    </div>
  )
}

export default Tags