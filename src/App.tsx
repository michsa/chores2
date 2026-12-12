import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './AppLayout'
import MultiTaskView from './pages/MultiTaskView'
import SingleTaskView from './pages/SingleTaskView'
import SingleTaskMetrics from './pages/SingleTaskMetrics'
import EditTask from './pages/EditTask'
import EditCompletion from './pages/EditCompletion'
import About from './pages/About'
import Settings from './pages/Settings'
import Tags from './pages/Tags'
import { devSeed } from './devSeed'

function App() {
  useEffect(() => {
    if (import.meta.env.DEV) devSeed()
  }, [])
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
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
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="*" element={<Navigate to="/tasks/_all" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App