import React from 'react'
import { useNavigate } from 'react-router-dom'
import { sortBy, without } from 'lodash'

import { Box, Spacer } from '.'
import TaskListItem from './TaskListItem'

import { useSelector, useDispatch } from '../hooks'
import { getFilteredTasks } from '../redux/selectors'
import { savePins } from '../redux/thunks'
import { Filter } from '../types'
import { calcUrgency } from '../utils'

type Props = {
  filter: Filter
  query?: string
}

const FOOTER_SPACE = 36 * 2 + 8 // footerButton * 2 + spacer s

const FilteredTasks = ({ filter, query }: Props) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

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

  return (
    <Box paddingX="xs">
      {sortedTasks.map((item, i) => (
        <React.Fragment key={item.id + item.runningPoints}>
          {i > 0 && <Spacer size="s" />}
          <TaskListItem
            item={item}
            isPinned={isPinned(item.id)}
            onPress={() => navigate(`/task/${item.id}`)}
            onLongPress={() => togglePin(item.id)}
            onEdit={() => navigate(`/task/${item.id}/edit`)}
            onComplete={() => navigate(`/task/${item.id}/complete`)}
          />
        </React.Fragment>
      ))}
      {/* space at the bottom so the last item can scroll above the floating + button */}
      <Spacer size="s" />
      <Box minHeight={FOOTER_SPACE} />
    </Box>
  )
}

export default FilteredTasks
