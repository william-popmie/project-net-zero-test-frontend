import mockData from '../data/mock-data.json'
import { TreeView } from './components/TreeView'

function App() {
  return <TreeView data={mockData as any} />
}

export default App
