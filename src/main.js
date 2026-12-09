import { createRoot, updateRender } from '@mini-react/react-dom'
import App from './App'
import Counter from './Counter'

const root = document.getElementById('root')
createRoot(root).render(App)

setTimeout(() => {
  updateRender(Counter, root)
}, 2000)
