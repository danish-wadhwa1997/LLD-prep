import './App.css'
import { PipelineBoard } from './components/PipelineBoard'
import { LeadsProvider } from './context/LeadsContext'

function App() {
  return (
    <LeadsProvider>
      <PipelineBoard />
    </LeadsProvider>
  )
}

export default App
