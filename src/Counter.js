import { createElement } from '@mini-react/react'

function Counter() {
  return createElement(
    'div',
    { id: 'count' },
    createElement('h1', {}, '1 * 2 = 2'),
  )
}

const CounterF = createElement(Counter, {})

export default Counter = CounterF
