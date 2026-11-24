import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@emotion/react'

import {
  IconButton,
  Row,
  Card,
  SpacedList,
  TextInput,
  Icon,
  Divider,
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
      <TextInput
        ref={ref}
        placeholder="Search..."
        style={{ flex: 1 }}
        value={value}
        onChangeText={onChange}
      />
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
  const theme = useTheme()
  const navigate = useNavigate()
  const [query, setQuery] = useState<string>('')

  const filter = useContext(FilterContext)

  return (
    <React.Fragment>
      <SpacedList
        style={{ paddingLeft: theme.spacing.xs, paddingRight: theme.spacing.xs }}>
        <SearchBar value={query} onChange={setQuery} />
      </SpacedList>

      <Divider style={{ marginBottom: 0 }} />
      <FilteredTasks filter={filter} query={query} />

      <div
        style={{
          position: 'fixed',
          bottom: theme.spacing.s,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}>
        <IconButton
          onPress={() => navigate('/task/new')}
          name="plus"
          variant="primary"
          size="footerButton"
        />
      </div>
    </React.Fragment>
  )
}

export default TaskList
