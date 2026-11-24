import React from 'react'
import { useTheme } from '@emotion/react'
import { sortBy, without } from 'lodash'

import { Spacer } from '.'
import TaskListItem from './TaskListItem'

import { useSelector, useDispatch } from '../hooks'
import { getFilteredTasks } from '../redux/selectors'
import { savePins } from '../redux/thunks'
import { TaskWithTagsAndCompletions, Filter } from '../types'
import { calcUrgency } from '../utils'

type Props = {
  filter: Filter
  query?: string
}

const FilteredTasks = ({ filter, query }: Props) => {
  const dispatch = useDispatch()
  const theme = useTheme()

  const tasks = useSelector(getFilteredTasks, filter).filter(
    task => !query || task.settings.name.includes(query)
  )

  const pins = useSelector(state => state.pins)
  const isPinned = (id: string) => pins.includes(id)
  const togglePin = (id: string) =>
    dispatch(savePins(isPinned(id) ? without(pins, id) : [...pins, id]))

  const sortedTasks = sortBy(
    tasks,
    t => -calcUrgency(t) - (isPinned(t.id) ? 1000 : 0)
  )

  // TODO: wire these up when the router lands (singleTaskView / editTask /
  // completeTask)
  const viewTask = (id: string) => console.log(`[nav] singleTaskView ${id}`)
  const editTask = (id: string) => console.log(`[nav] editTask ${id}`)
  const completeTask = (id: string) => console.log(`[nav] completeTask ${id}`)

  return (
    <div style={{ paddingLeft: theme.spacing.xs, paddingRight: theme.spacing.xs }}>
      {sortedTasks.map((item, i) => (
        <React.Fragment key={item.id + item.runningPoints}>
          {i > 0 && <Spacer size="s" />}
          <TaskListItem
            item={item}
            isPinned={isPinned(item.id)}
            onPress={() => viewTask(item.id)}
            onLongPress={() => togglePin(item.id)}
            onEdit={() => editTask(item.id)}
            onComplete={() => completeTask(item.id)}
          />
        </React.Fragment>
      ))}
      {/* space at the bottom so the last item can scroll above the floating + button */}
      <Spacer size="s" />
      <div style={{ minHeight: theme.iconSizes.footerButton * 2 }} />
    </div>
  )
}

export default FilteredTasks
