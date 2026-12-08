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
        props: {
          children: [
            {
              type: 'TEXT_ELEMENT',
              props: {
                nodeValue: 'hi',
                children: [],
              },
            },
          ],
        },
      },
    ],
  },
}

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
render(vnode, root)
