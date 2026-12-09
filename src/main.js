import { createElement } from '@mini-react/react'
import { createRoot } from '@mini-react/react-dom'
import App from './App'
import Counter from './Counter'

const AppF = createElement(App, {})
const CounterF = createElement(Counter, { count: 2 })

const root = document.getElementById('root')
createRoot(root).render(AppF)

setTimeout(() => {
  createRoot(root).render(CounterF)
}, 2000)
