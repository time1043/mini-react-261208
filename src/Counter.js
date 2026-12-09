import { createElement } from '@mini-react/react'

const Counter = createElement(
  'div',
  { id: 'count' },
  createElement('h1', {}, '1 * 2 = 2'),
)

export default Counter
