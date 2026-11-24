import React, { createContext, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTheme } from '@emotion/react'
import { startCase } from 'lodash'

import {
  Row,
  Text,
  Button,
  IconButton,
  Picker,
} from '../components'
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

export type MultiTaskTab = 'taskList' | 'metrics'

const MultiTaskView = ({ tab }: { tab: MultiTaskTab }) => {
  const theme = useTheme()
  const navigate = useNavigate()
  const { filterId = '_all' } = useParams()

  const filters = useSelector(getFilters) as { [k: FilterID]: Filter }
  const selectedFilter = filters[filterId] ?? {}

  const [showFilterControls, toggleFilterControls] = useFlag()

  const setTab = (next: MultiTaskTab) =>
    navigate(next === 'metrics' ? `/tasks/${filterId}/metrics` : `/tasks/${filterId}`)
  const selectFilter = (next: FilterID) => {
    if (next !== filterId) navigate(`/tasks/${next}`)
  }

  return (
    <FilterContext.Provider value={selectedFilter}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.m,
          padding: theme.spacing.m,
          backgroundColor: theme.colors.headerBackground,
        }}>
        <Text variant="primary" size="large">
          {selectedFilter?.name ?? 'Tasks'}
        </Text>
        <div style={{ flex: 1 }}>
          <Picker
            selectedValue={filterId}
            onValueChange={selectFilter}
            options={Object.values(filters).map(f => ({
              label: startCase(f.name),
              value: f.id,
            }))}
          />
        </div>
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
          color={tab === 'metrics' ? 'accent' : 'highlight'}
          onPress={() => setTab('metrics')}
        />
      </Row>

      {tab === 'taskList' ? <TaskList /> : <MultiTaskMetrics />}
    </FilterContext.Provider>
  )
}

export default MultiTaskView