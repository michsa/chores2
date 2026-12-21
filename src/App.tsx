import { useEffect } from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import AppLayout from './AppLayout'
import MultiTaskView from './pages/MultiTaskView'
import SingleTaskView from './pages/SingleTaskView'
import EditTask from './pages/EditTask'
import EditCompletion from './pages/EditCompletion'
import About from './pages/About'
import Settings from './pages/Settings'
import Tags from './pages/Tags'
import { devSeed } from './devSeed'
import { RouteHandle } from './header'

// header for each route lives here, declaratively, like react-navigation's
// screen `options`. static titles are set here; data-driven titles and action
// handlers are provided by the page via usePageHeaderTitle / usePageHeaderAction.
// note: `handle` + `useMatches` require a data router (createBrowserRouter).
const header = (h: RouteHandle['header']): RouteHandle => ({ header: h })

const router = createBrowserRouter([
  {
    // pathless layout route — the app shell (sidebar + shared header)
    element: <AppLayout />,
    children: [
      { path: '/', element: <Navigate to="/tasks/_all" replace /> },

      {
        path: '/tasks/:filterId',
        element: <MultiTaskView tab="taskList" />,
        handle: header({
          actions: [
            { id: 'filter', name: 'filter', variant: 'primary', size: 'xlarge', color: 'accent' }
          ]
        })
      },
      {
        path: '/tasks/:filterId/metrics',
        element: <MultiTaskView tab="metrics" />,
        handle: header({
          actions: [
            { id: 'filter', name: 'filter', variant: 'primary', size: 'xlarge', color: 'accent' }
          ]
        })
      },

      {
        path: '/task/:id',
        element: <SingleTaskView tab="details" />,
        handle: header({
          actions: [
            { id: 'delete', name: 'trash-2', color: 'danger' },
            { id: 'edit', name: 'edit' },
            { id: 'complete', name: 'check-circle', variant: 'primary', size: 'xlarge' }
          ]
        })
      },
      {
        path: '/task/:id/metrics',
        element: <SingleTaskView tab="metrics" />,
        handle: header({
          actions: [
            { id: 'delete', name: 'trash-2', color: 'danger' },
            { id: 'edit', name: 'edit' },
            { id: 'complete', name: 'check-circle', variant: 'primary', size: 'xlarge' }
          ]
        })
      },

      {
        path: '/task/:id/edit',
        element: <EditTask />,
        handle: header({
          title: 'Edit Task',
          actions: [
            { id: 'save', name: 'save', variant: 'primary', size: 'xlarge', color: 'accent' }
          ]
        })
      },
      {
        path: '/task/new',
        element: <EditTask />,
        handle: header({
          title: 'Add Task',
          actions: [
            { id: 'save', name: 'save', variant: 'primary', size: 'xlarge', color: 'accent' }
          ]
        })
      },
      {
        path: '/task/:id/complete',
        element: <EditCompletion />,
        handle: header({
          title: 'Complete Task',
          actions: [{ id: 'check', name: 'check', variant: 'primary', size: 'xlarge' }]
        })
      },

      { path: '/about', element: <About />, handle: header({ title: 'About' }) },
      { path: '/settings', element: <Settings />, handle: header({ title: 'Settings' }) },
      { path: '/tags', element: <Tags />, handle: header({ title: 'Tags' }) },

      { path: '*', element: <Navigate to="/tasks/_all" replace /> }
    ]
  }
])

function App() {
  useEffect(() => {
    if (import.meta.env.DEV) devSeed()
  }, [])
  return <RouterProvider router={router} />
}

export default App
