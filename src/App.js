import { createElement } from '../packages/react'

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

export default App
