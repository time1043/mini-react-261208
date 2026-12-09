import { createRoot } from '@mini-react/react-dom'
import App from './App'
import Counter from './Counter'

const root = document.getElementById('root')
createRoot(root).render(App)

setTimeout(() => {
  createRoot(root).render(Counter)
}, 2000)
