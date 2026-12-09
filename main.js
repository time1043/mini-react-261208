function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...props,
      children: children.map((child) =>
        typeof child === 'object' ? child : createTextElement(child),
      ),
    },
  }
}

function createTextElement(text) {
  return {
    type: 'TEXT_ELEMENT',
    props: {
      nodeValue: text,
      children: [],
    },
  }
}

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

function render(vnode, container) {
  const dom =
    vnode.type !== 'TEXT_ELEMENT'
      ? document.createElement(vnode.type)
      : document.createTextNode(vnode.props.nodeValue)

  // handle props
  const props = vnode.props ?? {}
  Object.keys(props)
    .filter((key) => key !== 'children')
    .forEach((key) => {
      dom[key] = props[key]
    })
  // handle children
  const { children } = props
  if (Array.isArray(children)) {
    children.forEach((child) => render(child, dom)) // recursion
  } else if (typeof children === 'string') {
    const textNode = document.createTextNode(children)
    dom.append(textNode) // exit
  }

  container.append(dom)
}

const root = document.getElementById('root')
render(App, root)
