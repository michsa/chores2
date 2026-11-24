import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MultiTaskView from './pages/MultiTaskView'
import SingleTaskView from './pages/SingleTaskView'
import SingleTaskMetrics from './pages/SingleTaskMetrics'
import EditTask from './pages/EditTask'
import EditCompletion from './pages/EditCompletion'
import { devSeed } from './devSeed'

function App() {
  useEffect(() => {
    if (import.meta.env.DEV) devSeed()
  }, [])
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/tasks/_all" replace />} />
        <Route
          path="/tasks/:filterId"
          element={<MultiTaskView tab="taskList" />}
        />
        <Route
          path="/tasks/:filterId/metrics"
          element={<MultiTaskView tab="metrics" />}
        />
        <Route path="/task/:id" element={<SingleTaskView />} />
        <Route path="/task/:id/metrics" element={<SingleTaskMetrics />} />
        <Route path="/task/:id/edit" element={<EditTask />} />
        <Route path="/task/new" element={<EditTask />} />
        <Route path="/task/:id/complete" element={<EditCompletion />} />
        <Route path="*" element={<Navigate to="/tasks/_all" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App