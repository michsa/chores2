import React, { createContext, useState } from 'react'
import { useTheme } from '@emotion/react'

import { Row, SpacedList, Text, Button, IconButton } from '../components'
import TaskList from './TaskList'
import MultiTaskMetrics from './MultiTaskMetrics'
import FilterControls from '../components/FilterControls'
import { useSelector, useFlag } from '../hooks'
import { getFilters } from '../redux/selectors'
import { FilterID, Filter } from '../types'

export const FilterContext = createContext<Filter>({
  name: 'default filter',
  id: `filter-${Date.now()}`,
  configs: [],
})

type Tab = 'taskList' | 'multiTaskMetrics'

// NOTE: navigation/params aren't wired up yet (see navigation.md); the
// selected filter defaults to '_all' until the router lands.
const MultiTaskView = () => {
  const theme = useTheme()
  const filters = useSelector(getFilters) as { [k: FilterID]: Filter }

  const [tab, setTab] = useState<Tab>('taskList')
  const [showFilterControls, toggleFilterControls] = useFlag()

  const filterId: FilterID = '_all'
  const selectedFilter = filters[filterId] ?? {}

  return (
    <FilterContext.Provider value={selectedFilter}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: theme.spacing.m,
          backgroundColor: theme.colors.headerBackground,
        }}>
        <Text variant="primary" size="large">
          {selectedFilter?.name ?? 'Tasks'}
        </Text>
        <IconButton
          variant="primary"
          size="xlarge"
          name="filter"
          color={showFilterControls ? 'accent' : 'highlight'}
          onPress={toggleFilterControls}
        />
      </header>

      {showFilterControls && (
        <FilterControls
          config={selectedFilter?.configs?.[0]}
          onChange={() => {}}
        />
      )}

      <Row spacing="s" style={{ padding: theme.spacing.s }}>
        <Button
          title="Tasks"
          color={tab === 'taskList' ? 'accent' : 'highlight'}
          onPress={() => setTab('taskList')}
        />
        <Button
          title="Metrics"
          color={tab === 'multiTaskMetrics' ? 'accent' : 'highlight'}
          onPress={() => setTab('multiTaskMetrics')}
        />
      </Row>

      {tab === 'taskList' ? <TaskList /> : <MultiTaskMetrics />}
    </FilterContext.Provider>
  )
}

export default MultiTaskView
