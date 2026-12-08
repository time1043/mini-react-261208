const vnode = {
  type: 'div',
  props: {
    id: 'app',
    children: [
      {
        type: 'nav',
        props: { id: 'navbar', children: 'oswin' },
      },
      {
        type: 'main',
        props: { children: 'hi' },
      },
    ],
  },
}

function render(vnode, container) {
  const dom = document.createElement(vnode.type)

  // handle props
  Object.keys(vnode.props)
    .filter((key) => key !== 'children')
    .forEach((key) => {
      dom[key] = vnode.props[key]
    })
  // handle children
  const { children } = vnode.props
  if (Array.isArray(children)) {
    children.forEach((child) => render(child, dom)) // recursion
  } else {
    const textNode = document.createTextNode(children)
    dom.append(textNode) // exit
  }

  container.append(dom)
}

const root = document.getElementById('root')
render(vnode, root)
