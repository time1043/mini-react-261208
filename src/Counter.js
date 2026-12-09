import { createElement } from '@mini-react/react'

function Counter({ count }) {
  function handleClick() {
    console.log('click')
  }

  return createElement(
    'button',
    { id: 'count', onClick: handleClick },
    createElement('h1', {}, `${count} * 2 = ${count * 2}`),
  )
}

export default Counter
