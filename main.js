import React from 'https://esm.sh/react@19/?dev'
import ReactDOMClient from 'https://esm.sh/react-dom@19/client?dev'

// const app = {
//   type: 'div',
//   props: {
//     id: 'app',
//     children: 'hi',
//   },
// }

// Uncaught Error: Objects are not valid as a React child (found: object with keys {type, props}). If you meant to render a collection of children, use an array instead.

const app = React.createElement('div', { id: 'app' }, 'hi')
// console.log({ app })

ReactDOMClient.createRoot(document.getElementById('root')).render(app)
