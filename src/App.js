import { createElement } from '@mini-react/react'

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
  )
}

const AppF = createElement(App, {})

export default App = AppF
