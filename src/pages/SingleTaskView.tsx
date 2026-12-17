import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePageHeaderTitle, usePageHeaderAction } from '../header'
import TaskDetails from './TaskDetails'
import SingleTaskMetrics from './SingleTaskMetrics'
import ResponsiveTabs from '../components/ResponsiveTabs'
import { useDispatch } from '../hooks'
import { deleteTask } from '../redux/thunks'

type SingleTaskTab = 'details' | 'metrics'

const SingleTaskView = ({ tab }: { tab: SingleTaskTab }) => {
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const dispatch = useDispatch()

  usePageHeaderTitle('Task')
  usePageHeaderAction('edit', () => navigate(`/task/${id}/edit`))
  usePageHeaderAction('complete', () => navigate(`/task/${id}/complete`))
  usePageHeaderAction('delete', () => {
    dispatch(deleteTask(id))
    navigate('/tasks/_all')
  })

  const setTab = (tabId: string) => navigate(`/task/${id}${tabId === 'metrics' ? '/metrics' : ''}`)

  const tabs = [
    {
      id: 'details',
      label: 'Details',
      content: <TaskDetails />,
    },
    {
      id: 'metrics',
      label: 'Metrics',
      content: <SingleTaskMetrics />,
    },
  ]

  return (
    <ResponsiveTabs
      tabs={tabs}
      activeTabId={tab}
      onTabChange={setTab}
    />
  )
}

export default SingleTaskView
