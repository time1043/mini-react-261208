import React from 'https://esm.sh/react@19/?dev'
import ReactDOMClient from 'https://esm.sh/react-dom@19/client?dev'

const app = React.createElement('div', { id: 'app' }, 'hi')

ReactDOMClient.createRoot(document.getElementById('root')).render(app)
