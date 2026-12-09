import { createElement } from './packages/react'
import { createRoot } from './packages/react-dom'

const App = createElement(
  'div',
  { id: 'app' },
  createElement(
    'nav',
    { id: 'navbar', style: 'background-color: grey; color: purple' },
    'oswin',
  ),
  createElement('main', {}, 'hi'),
)

const root = document.getElementById('root')
createRoot(root).render(App)
