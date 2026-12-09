import { createElement } from '@mini-react/react'
import Counter from './Counter'

const CounterF = createElement(Counter, { count: 3 })

function App() {
  return createElement(
    'div',
    { id: 'app' },
    createElement(
      'nav',
      { id: 'navbar', style: 'background-color: grey; color: purple' },
      'oswin',
    ),
    createElement('main', {}, 'hi'),
    CounterF,
  )
}

export default App
