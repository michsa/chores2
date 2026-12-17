import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  IconButton,
  Row,
  Card,
  SpacedList,
  TextInput,
  Icon,
  Divider,
  Box,
  Floating,
} from '../components'
import FilteredTasks from '../components/FilteredTasks'
import { FilterContext } from './MultiTaskView'

const SearchBar = ({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) => {
  const ref = React.useRef<HTMLInputElement>(null)
  return (
    <Row as={Card} spacing="xs">
      <Icon name="search" />
      <Box flex={1}>
        <TextInput
          ref={ref}
          placeholder="Search..."
          value={value}
          onChangeText={onChange}
        />
      </Box>
      {!!value && (
        <IconButton
          name="delete"
          size="regular"
          color="text"
          onPress={() => {
            onChange('')
            ref.current?.focus()
          }}
        />
      )}
    </Row>
  )
}

const TaskList = () => {
  const navigate = useNavigate()
  const [query, setQuery] = useState<string>('')

  const filter = useContext(FilterContext)

  return (
    <React.Fragment>
      <SpacedList paddingX="xs">
        <SearchBar value={query} onChange={setQuery} />
      </SpacedList>

      <Divider marginBottom={0} />
      <FilteredTasks filter={filter} query={query} />

      <Floating bottom="s" justify="center">
        <IconButton
          onPress={() => navigate('/task/new')}
          name="plus"
          variant="primary"
          size="footerButton"
        />
      </Floating>
    </React.Fragment>
  )
}

export default TaskList
