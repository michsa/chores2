import React from 'react'
import { SpacedList, Text, Box } from '../components'
import TagList from '../components/TagList'
import { useSelector } from '../hooks'
import { getTags } from '../redux/selectors'

// placeholder — will eventually allow managing tags
const Tags = () => {
  const tags = useSelector(getTags)
  return (
    <Box padding="l">
      <SpacedList spacing="s">
        <Text color="placeholderText">All tags used in tasks:</Text>
        <TagList tags={tags} />
      </SpacedList>
    </Box>
  )
}

export default Tags
