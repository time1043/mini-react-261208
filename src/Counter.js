import { createElement } from '@mini-react/react'

function Counter({ count }) {
  return createElement(
    'div',
    { id: 'count' },
    createElement('h1', {}, `${count} * 2 = ${count * 2}`),
  )
}

export default Counter
