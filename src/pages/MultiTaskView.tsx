import React, { createContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { usePageHeaderTitle, usePageHeaderAction } from '../header'
import TaskList from './TaskList'
import MultiTaskMetrics from './MultiTaskMetrics'
import FilterControls from '../components/FilterControls'
import ResponsiveTabs from '../components/ResponsiveTabs'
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
  const navigate = useNavigate()
  const { filterId = '_all' } = useParams()

  const filters = useSelector(getFilters) as { [k: FilterID]: Filter }
  const selectedFilter = filters[filterId] ?? {}

  const [showFilterControls, toggleFilterControls] = useFlag()

  usePageHeaderTitle(selectedFilter?.name ?? 'Tasks')
  usePageHeaderAction('filter', toggleFilterControls)

  const setTab = (nextId: string) => {
    const next = nextId as MultiTaskTab
    navigate(next === 'metrics' ? `/tasks/${filterId}/metrics` : `/tasks/${filterId}`)
  }

  const tabs = [
    {
      id: 'taskList',
      label: 'Tasks',
      content: <TaskList />,
    },
    {
      id: 'metrics',
      label: 'Metrics',
      content: <MultiTaskMetrics />,
    },
  ]

  return (
    <FilterContext.Provider value={selectedFilter}>
      {showFilterControls && (
        <FilterControls
          config={selectedFilter?.configs?.[0]}
          onChange={() => {}}
        />
      )}

      <ResponsiveTabs
        tabs={tabs}
        activeTabId={tab}
        onTabChange={setTab}
      />
    </FilterContext.Provider>
  )
}

export default MultiTaskView
