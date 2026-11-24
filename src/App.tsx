import { useEffect } from 'react'
import MultiTaskView from './pages/MultiTaskView'
import { devSeed } from './devSeed'

function App() {
  useEffect(() => {
    if (import.meta.env.DEV) devSeed()
  }, [])
  return <MultiTaskView />
}

export default App
