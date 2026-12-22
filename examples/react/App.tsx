import '../../packages/styles/theme.css'
import { Dashboard } from '../../packages/components/index'
export default function App() {
  return (
    <main data-w9="product">
      <Dashboard servers={[{ name: 'web-01', status: 'Running', cpu: 32 }]} />
    </main>
  )
}
